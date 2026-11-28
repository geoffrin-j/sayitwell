/**
 * Optional accounts with Supabase: sign-in (Google or an emailed link), a profile (nickname, age, parent consent),
 * progress synced between devices, and the weekly leaderboard. Learning never needs an account: without one,
 * progress stays in the browser exactly as before.
 *
 * The Supabase library is downloaded only when someone signs in (or is already signed in), so the site stays light.
 * Database setup: supabase/schema.sql. Keys: src/content/site.ts (publishable key only).
 */
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { site } from "../content/site";
import { applySynced, load, mergeProgress, resetProgress, storeKey, subscribe as onProgress, type Progress } from "./storage";

export interface Profile {
  id: string;
  nickname: string;
  is_adult: boolean;
  parent_consent: boolean;
  parent_name: string | null;
  parent_email: string | null;
  on_leaderboard: boolean;
}

export interface CloudState {
  /** off: no Supabase configured; checking: finding out; out: signed out; setup: signed in, no profile yet; in: ready. */
  status: "off" | "checking" | "out" | "setup" | "in";
  email?: string;
  /** First name from Google (if signed in with Google), to suggest a nickname. */
  givenName?: string;
  profile?: Profile;
  syncing?: boolean;
  lastSync?: number;
  error?: string;
}

export const cloudEnabled = !!(site.supabaseUrl && site.supabaseKey);
const AUTH_KEY = storeKey("auth");
const RETURN_KEY = storeKey("after-sign-in");

let state: CloudState = { status: cloudEnabled ? "checking" : "off" };
const listeners = new Set<() => void>();
function set(patch: Partial<CloudState>) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const useCloud = () => useSyncExternalStore(subscribe, () => state);

let clientP: Promise<SupabaseClient> | null = null;
function client(): Promise<SupabaseClient> {
  clientP ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(site.supabaseUrl, site.supabaseKey, {
      // PKCE puts ?code=… in the address (not #…), which leaves the site's # routes alone.
      auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: AUTH_KEY },
    }),
  );
  return clientP;
}

const hasStoredSession = () => {
  try {
    return !!localStorage.getItem(AUTH_KEY);
  } catch {
    return false;
  }
};

/** Starts accounts at page load: only downloads Supabase if there's a session or a sign-in is completing. */
export async function startCloud() {
  if (!cloudEnabled) return;
  const completing = new URLSearchParams(location.search).has("code");
  const failed = new URLSearchParams(location.search).get("error_description");
  if (failed) {
    cleanAddress();
    set({ status: "out", error: failed });
    return;
  }
  if (!completing && !hasStoredSession()) {
    set({ status: "out" });
    return;
  }
  try {
    const sb = await client();
    listen(sb);
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    if (completing) cleanAddress();
    await onSession(data.session);
  } catch (e) {
    cleanAddress();
    set({ status: "out", error: message(e) });
  }
}

/** Removes ?code=… after sign-in and returns to the page the learner signed in from. */
function cleanAddress() {
  let back = "";
  try {
    back = sessionStorage.getItem(RETURN_KEY) ?? "";
    sessionStorage.removeItem(RETURN_KEY);
  } catch {
    /* ignore */
  }
  history.replaceState(null, "", location.pathname + (back || location.hash || "#/me"));
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

let currentUser = "";
async function onSession(session: Session | null) {
  if (!session) {
    currentUser = "";
    set({ status: "out", email: undefined, profile: undefined });
    return;
  }
  if (session.user.id === currentUser && state.status !== "checking") return;
  currentUser = session.user.id;
  const meta = session.user.user_metadata ?? {};
  const full = String(meta.full_name ?? meta.name ?? "");
  set({ email: session.user.email ?? undefined, givenName: String(meta.given_name ?? full.split(" ")[0] ?? "") || undefined, error: undefined });
  const sb = await client();
  const { data, error } = await sb.from("profiles").select("*").eq("id", session.user.id).maybeSingle();
  if (error) return set({ status: "out", error: message(error) });
  if (!data) return set({ status: "setup" });
  set({ status: "in", profile: data as Profile });
  await syncNow();
}

const rememberPlace = () => {
  try {
    sessionStorage.setItem(RETURN_KEY, location.hash || "#/me");
  } catch {
    /* ignore */
  }
};

/** Listens for sign-in changes (token refresh, sign-out in another tab) once Supabase is loaded. */
let listening = false;
function listen(sb: SupabaseClient) {
  if (listening) return;
  listening = true;
  sb.auth.onAuthStateChange((_event, session) => {
    // Run outside the auth callback (Supabase advises against awaiting its calls inside it).
    setTimeout(() => void onSession(session), 0);
  });
}

/**
 * Sign-in with Google's own button (components/GoogleButton.tsx): Google's window opens from this site and hands back
 * an ID token, which Supabase checks. `nonce` is the raw value whose SHA-256 was given to Google. No redirect, so the
 * learner stays on the page they were on.
 */
export async function signInWithGoogleToken(token: string, nonce: string): Promise<string | null> {
  try {
    const sb = await client();
    listen(sb);
    const { data, error } = await sb.auth.signInWithIdToken({ provider: "google", token, nonce });
    if (error) return message(error);
    await onSession(data.session);
    return null;
  } catch (e) {
    return message(e);
  }
}

/** The older sign-in: a redirect through Supabase's address (used when site.googleClientId is empty). */
export async function signInWithGoogle() {
  rememberPlace();
  const sb = await client();
  const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/" } });
  if (error) set({ error: message(error) });
}

/** Sends a one-time sign-in link. It must be opened in this same browser (the sign-in is tied to it). */
export async function signInWithEmail(email: string): Promise<string | null> {
  rememberPlace();
  const sb = await client();
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + "/", shouldCreateUser: true } });
  return error ? message(error) : null;
}

/** Saves anything pending, signs out, and clears this device (the progress is safe in the account). */
export async function signOut() {
  clearTimeout(timer);
  await flush();
  const sb = await client();
  await sb.auth.signOut();
  currentUser = "";
  // Mark signed out first, so clearing this device is never saved over the account.
  set({ status: "out", email: undefined, profile: undefined, lastSync: undefined });
  resetProgress();
}

export type ProfileInput = Omit<Profile, "id">;

/** Creates or updates the learner's profile. Returns an error message, or null. */
export async function saveProfile(input: ProfileInput): Promise<string | null> {
  const sb = await client();
  const { data: u } = await sb.auth.getUser();
  if (!u.user) return "You're signed out. Please sign in again.";
  const row = {
    id: u.user.id,
    ...input,
    on_leaderboard: input.is_adult && input.on_leaderboard,
    consent_at: input.is_adult ? null : new Date().toISOString(),
  };
  const { data, error } = await sb.from("profiles").upsert(row).select().single();
  if (error) return /profiles_nickname_unique|duplicate/i.test(error.message) ? "That nickname is taken. Try another." : message(error);
  set({ status: "in", profile: data as Profile });
  await syncNow();
  return null;
}

/** Pulls the cloud copy, merges it with this device's progress, and pushes the result back. */
export async function syncNow() {
  if (state.status !== "in" || state.syncing) return;
  set({ syncing: true });
  try {
    const sb = await client();
    const { data: u } = await sb.auth.getUser();
    if (!u.user) throw new Error("Signed out.");
    const { data, error } = await sb.from("progress").select("data").eq("user_id", u.user.id).maybeSingle();
    if (error) throw error;
    const merged = data?.data ? mergeProgress(load(), data.data as Progress) : load();
    applySynced(merged);
    await push(sb, u.user.id, merged);
    set({ syncing: false, lastSync: Date.now(), error: undefined });
  } catch (e) {
    set({ syncing: false, error: message(e) });
  }
}

async function push(sb: SupabaseClient, userId: string, p: Progress) {
  const { error } = await sb.from("progress").upsert({ user_id: userId, data: p, updated_at: new Date().toISOString() });
  if (error) throw error;
  // The last 14 days of XP feed the weekly leaderboard.
  const days = Object.entries(p.xp ?? {})
    .sort()
    .slice(-14)
    .map(([day, xp]) => ({ user_id: userId, day, xp: Math.min(1500, Math.max(0, Math.round(xp))) }));
  if (days.length) {
    const { error: e2 } = await sb.from("xp_days").upsert(days);
    if (e2) throw e2;
  }
}

// Signed in, the account is the real copy: every change is saved to it within a couple of seconds (several quick
// answers make one upload), and straight away when the learner leaves or hides the page. The browser keeps a
// working copy only so answers feel instant on slow connections.
let timer: ReturnType<typeof setTimeout> | undefined;
let dirty = false;
async function flush() {
  if (state.status !== "in" || !dirty) return;
  dirty = false;
  try {
    const sb = await client();
    const { data } = await sb.auth.getSession();
    const id = data.session?.user.id;
    if (id) await push(sb, id, load());
    set({ lastSync: Date.now(), error: undefined });
  } catch (e) {
    dirty = true;
    set({ error: message(e) });
  }
}
onProgress(() => {
  if (state.status !== "in" || state.syncing) return;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(() => void flush(), 1500);
});
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush();
  });
  window.addEventListener("online", () => void flush());
}

export interface LeaderRow {
  rank: number;
  nickname: string;
  xp: number;
  is_me: boolean;
}

export async function weeklyLeaderboard(): Promise<{ rows: LeaderRow[]; error?: string }> {
  if (!cloudEnabled) return { rows: [] };
  const sb = await client();
  const { data, error } = await sb.rpc("weekly_leaderboard");
  return error ? { rows: [], error: message(error) } : { rows: (data ?? []) as LeaderRow[] };
}

/** Deletes the login, profile, synced progress and XP. Progress on this device stays. */
export async function deleteAccount(): Promise<string | null> {
  const sb = await client();
  const { error } = await sb.rpc("delete_my_account");
  if (error) return message(error);
  await sb.auth.signOut();
  currentUser = "";
  set({ status: "out", email: undefined, profile: undefined, lastSync: undefined });
  return null;
}

function message(e: unknown): string {
  const m = e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : String(e);
  if (/fetch|network/i.test(m)) return "Couldn't reach the server. Check your internet connection.";
  if (/schema cache|does not exist|relation .* does not exist/i.test(m)) return "Accounts aren't fully set up yet. Please try again later.";
  return m;
}
