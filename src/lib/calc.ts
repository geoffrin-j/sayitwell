/**
 * Marking a written calculation the way a Cambridge mark scheme does, on the device (no AI):
 * - A1 for each final answer: the right value (allowing rounding), its unit, at least 2 significant
 *   figures unless the answer is exact. A missing or wrong unit, or too few figures, loses that mark.
 * - C1 for each method step, found in her working: an equation in any form (symbols or words), a
 *   correct substitution, or a correct intermediate value. A correct final answer earns all of its
 *   method marks, and a later step found earns the earlier ones (as a mark scheme says "implied").
 * - B1 for a decision (floats or sinks, which direction): a choice.
 * - Error carried forward: a value worked out correctly from her own wrong earlier answer still scores.
 */
import type { CalcAnswer, CalcScheme, CalcStep } from "../content/schema";
import { normaliseUnit, parseNumber, sigFigsOf, type ParsedNumber } from "./numeric";

/* ---------------- Units ---------------- */

/** Unit → [base unit, factor to the base]. Accepts any correct unit, e.g. 1.6 km for 1600 m. */
const UNITS: Record<string, [string, number]> = {
  "": ["", 1],
  "%": ["", 0.01],
  m: ["m", 1],
  km: ["m", 1000],
  cm: ["m", 0.01],
  mm: ["m", 0.001],
  kg: ["kg", 1],
  g: ["kg", 0.001],
  t: ["kg", 1000],
  s: ["s", 1],
  ms: ["s", 0.001],
  min: ["s", 60],
  h: ["s", 3600],
  hr: ["s", 3600],
  N: ["N", 1],
  kN: ["N", 1e3],
  MN: ["N", 1e6],
  J: ["J", 1],
  kJ: ["J", 1e3],
  MJ: ["J", 1e6],
  GJ: ["J", 1e9],
  Nm: ["Nm", 1],
  W: ["W", 1],
  kW: ["W", 1e3],
  MW: ["W", 1e6],
  GW: ["W", 1e9],
  "J/s": ["W", 1],
  Pa: ["Pa", 1],
  kPa: ["Pa", 1e3],
  MPa: ["Pa", 1e6],
  "N/m²": ["Pa", 1],
  "N/cm²": ["Pa", 1e4],
  "m/s": ["m/s", 1],
  "km/h": ["m/s", 1 / 3.6],
  "cm/s": ["m/s", 0.01],
  "m/s²": ["m/s²", 1],
  "kg/m³": ["kg/m³", 1],
  "g/cm³": ["kg/m³", 1000],
  "g/ml": ["kg/m³", 1000],
  "m³": ["m³", 1],
  "cm³": ["m³", 1e-6],
  ml: ["m³", 1e-6],
  l: ["m³", 1e-3],
  L: ["m³", 1e-3],
  litre: ["m³", 1e-3],
  litres: ["m³", 1e-3],
  "m²": ["m²", 1],
  "cm²": ["m²", 1e-4],
  "mm²": ["m²", 1e-6],
  "N/kg": ["N/kg", 1],
  "N/m": ["N/m", 1],
  "N/cm": ["N/m", 100],
  "N/mm": ["N/m", 1000],
  "cm/N": ["m/N", 0.01],
  "m/N": ["m/N", 1],
  "kgm/s": ["kgm/s", 1],
  Ns: ["kgm/s", 1],
  "Pa/m": ["Pa/m", 1],
  "N/m³": ["Pa/m", 1],
  "°C": ["°C", 1],
  K: ["K", 1],
  "J/kg°C": ["J/kg°C", 1],
  "J/(kg°C)": ["J/kg°C", 1],
  "J/kgK": ["J/kg°C", 1],
  "J/(kgK)": ["J/kg°C", 1],
  "Jkg⁻¹°C⁻¹": ["J/kg°C", 1],
  "Jkg⁻¹K⁻¹": ["J/kg°C", 1],
  "kJ/kg°C": ["J/kg°C", 1000],
  "kJ/(kg°C)": ["J/kg°C", 1000],
  "J/g°C": ["J/kg°C", 1000],
  "°C/s": ["°C/s", 1],
  "°C/min": ["°C/s", 1 / 60],
  "mm/s": ["m/s", 0.001],
  "cm/min": ["m/s", 0.01 / 60],
  "cm/h": ["m/s", 0.01 / 3600],
  "cm/hour": ["m/s", 0.01 / 3600],
  "cm/hr": ["m/s", 0.01 / 3600],
  "m/min": ["m/s", 1 / 60],
  "mm/min": ["m/s", 0.001 / 60],
  "cm³/°C": ["m³/°C", 1e-6],
  "cm³/s": ["m³/s", 1e-6],
  "cm³/min": ["m³/s", 1e-6 / 60],
  // Data sizes (Computer Science): powers of 1024, as the syllabus requires.
  // REVIEW: KB / MB / GB are accepted as KiB / MiB / GiB when the value uses 1024; check recent mark schemes.
  b: ["bit", 1],
  bit: ["bit", 1],
  bits: ["bit", 1],
  B: ["bit", 8],
  byte: ["bit", 8],
  bytes: ["bit", 8],
  nibble: ["bit", 4],
  nibbles: ["bit", 4],
  KiB: ["bit", 8 * 1024],
  MiB: ["bit", 8 * 1024 ** 2],
  GiB: ["bit", 8 * 1024 ** 3],
  TiB: ["bit", 8 * 1024 ** 4],
  PiB: ["bit", 8 * 1024 ** 5],
  EiB: ["bit", 8 * 1024 ** 6],
  KB: ["bit", 8 * 1024],
  MB: ["bit", 8 * 1024 ** 2],
  GB: ["bit", 8 * 1024 ** 3],
  TB: ["bit", 8 * 1024 ** 4],
  kibibytes: ["bit", 8 * 1024],
  mebibytes: ["bit", 8 * 1024 ** 2],
  gibibytes: ["bit", 8 * 1024 ** 3],
  "°": ["°", 1],
  deg: ["°", 1],
  degrees: ["°", 1],
};

/** "N m" and "N·m" → "Nm", "kg m/s" → "kgm/s", "m s^-1" → "m/s", "J s-1" → "W" … */
function unitKey(raw: string): string {
  let u = raw
    .replace(/[·.]/g, "")
    .replace(/\bper\b/gi, "/")
    .replace(/\s+/g, "")
    .replace(/\^?(?:-|−|⁻)1$|⁻¹$/, "⁻¹")
    .replace(/s(?:\^?(?:-|−)1|⁻¹)$/, "/s")
    .replace(/s(?:\^?(?:-|−)2|⁻²)$/, "/s²")
    .replace(/m(?:\^?(?:-|−)3|⁻³)$/, "/m³")
    .replace(/m(?:\^?(?:-|−)2|⁻²)$/, "/m²")
    .replace(/\/s\/s$/, "/s²")
    .replace(/\/\//g, "/");
  u = normaliseUnit(u);
  // Degrees Celsius typed as "C", "oC", "deg C" or "degrees C" (also in rates such as °C/min).
  u = u
    .replace(/^(?:º|o|deg|degrees|degree)?(?=C(?:\/|$))/i, "°")
    .replace(/^°c/, "°C")
    .replace(/\/(?:º|o|deg|degrees|degree|°)?C$/i, "/°C");
  if (u === "newtons" || u === "newton") return "N";
  if (u === "joules" || u === "joule") return "J";
  if (u === "watts" || u === "watt") return "W";
  if (u === "pascals" || u === "pascal") return "Pa";
  if (u === "seconds" || u === "sec" || u === "secs") return "s";
  if (u === "metres" || u === "meters" || u === "metre" || u === "meter") return "m";
  if (u === "Nm" || u === "mN") return "Nm";
  if (u === "kgm/s" || u === "kgms⁻¹" || u === "Ns" || u === "sN") return u === "sN" ? "Ns" : u;
  if (u === "per cent" || u === "percent") return "%";
  return u;
}

const LOWER = new Map<string, string>();
for (const k of Object.keys(UNITS)) {
  const l = k.toLowerCase();
  // Only where lower case is unambiguous (not mW / MW, mN / MN …).
  LOWER.set(l, LOWER.has(l) ? "" : k);
}

/** The base unit and factor for what she typed, or undefined if it isn't a unit we know. */
export function unitOf(raw: string): [string, number] | undefined {
  const k = unitKey(raw);
  if (UNITS[k]) return UNITS[k];
  const l = LOWER.get(k.toLowerCase());
  return l ? UNITS[l] : undefined;
}

/* ---------------- Numbers in the working ---------------- */

const NUM = /[-−]?(?:\d+(?:[.,]\d+)?|\.\d+)(?:\s*[x×*]\s*10\s*\^?\s*[-−⁻]?[\d⁰¹²³⁴⁵⁶⁷⁸⁹]+|[eE][-+]?\d+)?/g;

/** Every number written in the working, e.g. "Δv = 2.5 × 6.0 = 15 m/s" → 2.5, 6.0, 15. */
export function numbersIn(text: string): number[] {
  const t = text.replace(/(\d) (?=\d{3}\b)/g, "$1").replace(/(\d),(?=\d{3}\b)/g, "$1");
  const out: number[] = [];
  for (const m of t.match(NUM) ?? []) {
    const p = parseNumber(m.replace(",", "."));
    if (p) out.push(Math.abs(p.value));
  }
  return out;
}

/** Close enough to count as the same value in working (1%, allowing her own rounding). */
const near = (a: number, b: number, rel = 0.011) => Math.abs(a - b) <= rel * Math.max(Math.abs(b), 1e-12);

/* ---------------- Equations, in any form ---------------- */

/** Working with spaces, multiplication signs and formatting removed, so equations can be found. */
export function squash(text: string): string {
  return text
    .replace(/\s[xX]\s/g, "*")
    .toLowerCase()
    .replace(/\$/g, "")
    .replace(/\\(times|cdot)/g, "*")
    .replace(/\\div/g, "/")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)")
    .replace(/\\rho/g, "ρ")
    .replace(/\\delta/g, "δ")
    .replace(/\\theta/g, "θ")
    .replace(/[÷]/g, "/")
    .replace(/[−–]/g, "-")
    .replace(/[×·*]/g, "")
    .replace(/½/g, "1/2")
    .replace(/0\.5(?=[a-z(])/g, "1/2")
    .replace(/\^2|\*\*2/g, "²")
    .replace(/([a-z)])2(?![0-9])/g, "$1²")
    .replace(/\bdelta|change ?in|δ|∆/g, "Δ")
    .replace(/\s+/g, "");
}

/**
 * Accepted forms of each Unit 1 equation, as `squash` writes them. Words or symbols; any
 * rearrangement. A step names one of these keys.
 */
export const EQUATIONS: Record<string, string[]> = {
  speed: ["v=s/t", "v=d/t", "s=vt", "d=vt", "t=s/v", "t=d/v", "speed=distance/time", "distance=speedtime", "distance=timespeed", "time=distance/speed", "speed=totaldistance/totaltime", "averagespeed=totaldistance/totaltime", "averagespeed=distance/time", "v=Δs/Δt"],
  acceleration: ["a=Δv/Δt", "a=Δv/t", "a=(v-u)/t", "a=v-u/t", "Δv=aΔt", "Δv=at", "v=u+at", "acceleration=Δvelocity/time", "acceleration=Δspeed/time", "acceleration=Δvelocity/Δtime", "a=(vf-vi)/t", "t=Δv/a"],
  weight: ["w=mg", "w=gm", "m=w/g", "g=w/m", "weight=mass", "mass=weight/g", "mass=weight/gravitationalfieldstrength", "fieldstrength=weight/mass", "gravitationalfieldstrength=weight/mass", "f=mg"],
  density: ["ρ=m/v", "d=m/v", "p=m/v", "m=ρv", "m=vρ", "v=m/ρ", "density=mass/volume", "density=totalmass/totalvolume", "mass=densityvolume", "mass=volumedensity", "volume=mass/density", "ρv"],
  spring: ["f=kx", "k=f/x", "x=f/k", "springconstant=force/extension", "extension=force/springconstant", "force=springconstantextension", "k=f/e", "e=f/k", "f=ke"],
  fma: ["f=ma", "a=f/m", "m=f/a", "force=massacceleration", "acceleration=force/mass", "resultantforce=massacceleration"],
  moment: ["moment=forcedistance", "moment=fd", "m=fd", "moment=forceperpendiculardistance", "moment=fx", "clockwise=anticlockwise", "clockwisemoment=anticlockwisemoment", "f1d1=f2d2", "momentsaboutthe"],
  momentum: ["p=mv", "momentum=massvelocity", "momentum=mv", "p=m(v-u)", "Δp=mΔv", "Δp=m(v-u)", "Δmomentum=mΔv"],
  impulse: ["impulse=fΔt", "impulse=ft", "fΔt=Δ(mv)", "ft=mv-mu", "f=Δp/Δt", "f=Δp/t", "f=Δmomentum/time", "force=Δmomentum/time", "impulse=Δmomentum", "impulse=Δp", "f=(mv-mu)/t", "f=m(v-u)/t", "f=mΔv/t"],
  ke: ["ek=1/2mv²", "ke=1/2mv²", "k=1/2mv²", "e=1/2mv²", "1/2mv²", "kineticenergy=1/2massvelocity²", "kineticenergy=1/2massspeed²", "mv²/2"],
  gpe: ["ep=mgh", "Δep=mgΔh", "gpe=mgh", "pe=mgh", "e=mgh", "mgh", "mgΔh", "gpe=massgheight", "potentialenergy=mgh"],
  work: ["w=fd", "w=fs", "wd=fd", "work=forcedistance", "workdone=forcedistance", "e=fd", "workdone=fd", "Δe=fd"],
  power: ["p=w/t", "p=e/t", "p=Δe/t", "p=Δe/Δt", "e=pt", "Δe=pt", "w=pt", "power=energy/time", "power=workdone/time", "power=work/time", "energy=powertime", "t=e/p", "time=energy/power"],
  efficiency: ["efficiency=usefulenergyoutput/totalenergyinput", "efficiency=useful/total", "efficiency=usefulpoweroutput/totalpowerinput", "efficiency=output/input", "efficiency=usefuloutput/totalinput", "efficiency=usefulenergy/totalenergy", "efficiency=usefulpower/totalpower", "efficiency=(useful", "eff=useful"],
  pressure: ["p=f/a", "f=pa", "a=f/p", "pressure=force/area", "force=pressurearea", "area=force/pressure"],
  liquid: ["p=ρgh", "Δp=ρgΔh", "p=hρg", "p=ρhg", "p=dgh", "p=hdg", "ρgh", "ρgΔh", "pressure=densityg", "pressure=depthdensityg", "p=pgh", "Δp=pgΔh"],
  // Unit 2 (thermal physics).
  kelvin: ["t=θ+273", "t(k)=θ+273", "t=θ(°c)+273", "k=°c+273", "k=c+273", "θ=t-273", "°c=k-273", "+273", "-273"],
  boyle: ["p1v1=p2v2", "p₁v₁=p₂v₂", "pv=constant", "pv=k", "p1v1", "p₁v₁"],
  shc: ["Δe=mcΔθ", "e=mcΔθ", "e=mcθ", "q=mcΔθ", "q=mcΔt", "e=mcΔt", "Δe=mcΔt", "c=Δe/mΔθ", "c=Δe/(mΔθ)", "c=e/mθ", "c=e/(mθ)", "c=e/mΔθ", "c=e/(mΔθ)", "mcΔθ", "mcΔt", "energy=massspecificheatcapacity"],
  // Chemistry: rate of diffusion, relative molecular mass, a mean of results, a change in a reading.
  rate: ["rate=distance/time", "rate=d/t", "rateofdiffusion=distance/time", "averagerate=distance/time", "speed=distance/time", "v=d/t", "v=s/t", "distance/time", "rate=distancemoved/time", "rate=distancetravelled/time"],
  mr: ["mr=", "relativemolecularmass=", "relativeformulamass=", "m(r)="],
  mean: ["mean=", "average=", "mean(", "average("],
  // Computer Science file sizes, written in words or symbols.
  imagesize: ["widthheightcolourdepth", "widthheightbitdepth", "resolutioncolourdepth", "pixelscolourdepth", "numberofpixelscolourdepth", "imageresolutioncolourdepth", "widthheightbits", "filesize=width", "size=width", "pixelsbits"],
  soundsize: ["sampleratesampleresolutionlength", "sampleratesampleresolutiontime", "sampleratesampleresolutionduration", "sampleratesampleresolutionseconds", "sampleratebitdepthtime", "sampleratebitdepthlength", "samplerateresolutiontime", "samplerateresolutionlength", "sampleratebitsseconds", "rateresolutiontime", "rateresolutionlength", "filesize=samplerate", "size=samplerate"],
  bytesize: ["/8", "÷8", "divideby8", "dividedby8"],
  kibisize: ["/1024", "÷1024", "divideby1024", "dividedby1024"],
  pythagoras: ["r²=", "=√(", "√(", "a²+b²", "pythagoras"],
  tan: ["tanθ=", "tan(θ)=", "θ=tan", "tan-1", "tan⁻¹", "arctan", "tanx=", "tana="],
};

/** Is equation `key` written somewhere in the working? */
export function hasEquation(work: string, key: string): boolean {
  const s = squash(work);
  return (EQUATIONS[key] ?? [key]).some((f) => s.includes(f));
}

/* ---------------- Substitutions ---------------- */

/** Numbers and operators only, e.g. "(24 − 0) ÷ 8.0 s" → "(24-0)/8". Numbers in a canonical form. */
const SUPS: Record<string, string> = { "⁻": "-", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

export function skeleton(text: string): string {
  return (
    text
      .replace(/(\d) (?=\d{3}\b)/g, "$1")
      .replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, e: string) => "10^" + [...e].map((c) => SUPS[c]).join(""))
      .replace(/(\d)\s*[xX]\s*(?=[\d(.])/g, "$1*")
      .replace(/½\s*[×*·xX]?\s*/g, "0.5*")
      .replace(/(?<![\d.])1\s*\/\s*2(?![\d.])\s*[×*·xX]?\s*/g, "0.5*")
      .replace(/\\times|\\cdot/g, "*")
      .replace(/\\div/g, "/")
      .replace(/[×·]/g, "*")
      .replace(/÷/g, "/")
      .replace(/[−–]/g, "-")
      .replace(/(\d)\s*\*\s*10\s*\^\s*(-?\d+)/g, "$1e$2")
      // A full stop ending a sentence is not a decimal point.
      .replace(/\.(?!\d)/g, " ")
      // Numbers in one form: 0.050 → 0.05, 2.4e6 → 2400000.
      .replace(/\d*\.?\d+(?:e[+-]?\d+)?/gi, (m) => String(Number(m)))
      // Units written after a number: 15 m/s × 40 s → 15 × 40.
      .replace(/(\d)\s*(?:[A-Za-zΩμ°%]+[²³]?(?:⁻¹|⁻²)?(?:\s*\/\s*[A-Za-z]+[²³]?)?)(?![\dA-Za-z])/g, "$1")
      .replace(/=/g, "|")
      // Any other words are breaks between expressions.
      .replace(/[^0-9.e+\-*/()|\s]+|(?<![\d])e|e(?![\d+-])/gi, "|")
      .replace(/([\d.])\s+(?=[\d.])/g, "$1|")
      .replace(/\s+/g, "")
      .replace(/\|+/g, "|")
  );
}

/**
 * A substitution such as "47.5/25" or "2.5*6": found if the working contains it (numbers compared
 * by value, units ignored). Multiplication of two numbers is accepted in either order.
 */
export function hasSubstitution(work: string, sub: string): boolean {
  const w = skeleton(work);
  const forms = [skeleton(sub)];
  const two = sub.match(/^\s*([^*/]+)\*([^*/]+)\s*$/);
  if (two) forms.push(skeleton(`${two[2]}*${two[1]}`));
  // Not part of a longer number: 124/8 doesn't contain the substitution 24/8.
  return forms.some((f) => {
    if (!f) return false;
    for (let i = w.indexOf(f); i >= 0; i = w.indexOf(f, i + 1)) {
      const before = w[i - 1] ?? "";
      const after = w[i + f.length] ?? "";
      if (!/[\d.]/.test(before) && !/[\d.]/.test(after)) return true;
    }
    return false;
  });
}

/* ---------------- Marking ---------------- */

/** Her answer to one final value: the number and unit typed, or the choice made. */
export interface CalcInput {
  value?: string;
  unit?: string;
  choice?: number;
}

export interface AnswerMark {
  /** The answer mark is scored. */
  ok: boolean;
  /** The number is right (the unit or figures may still lose the answer mark). */
  valueOk: boolean;
  /** Scored by error carried forward from her own earlier answer. */
  ecf: boolean;
  notes: string[];
  /** Her value in the answer's own unit, for later parts to carry forward. */
  value?: number;
}

export interface CalcResult {
  answers: AnswerMark[];
  steps: boolean[];
  got: number;
  max: number;
}

/** Earlier answers she gave, for error carried forward: p1… (parts of this question), a1… (this part). */
export type Carried = Record<string, number>;

function evalExpr(expr: string, vars: Carried): number | undefined {
  const names = [...new Set(expr.match(/\b[ap]\d\b/g) ?? [])];
  if (names.some((n) => vars[n] === undefined)) return undefined;
  try {
    // Content-authored expressions only (never her text), e.g. "p1 / 20".
    const v = new Function(...names, `return (${expr});`)(...names.map((n) => vars[n])) as number;
    return Number.isFinite(v) ? v : undefined;
  } catch {
    return undefined;
  }
}

function halfUnit(p: ParsedNumber): number {
  const v = Math.abs(p.value);
  if (v === 0) return 0.5;
  const sf = sigFigsOf(p);
  return 0.5 * 10 ** (Math.floor(Math.log10(v) + 1e-9) - sf + 1);
}

/** Marks one numerical answer against `a.value` (or a value carried forward), both in the answer's unit. */
function markValue(a: Extract<CalcAnswer, { value: number }>, input: CalcInput, carried?: number): AnswerMark {
  // A unit typed in the number box ("1.5 MPa") counts as the unit, if the unit box is empty.
  const both = (input.value ?? "").trim().match(/^(.*?[\d⁰¹²³⁴⁵⁶⁷⁸⁹])\s*([A-Za-zΩμ°%/][^]*)$/);
  if (both && !parseNumber(input.value ?? "") && parseNumber(both[1]) && !(input.unit ?? "").trim()) input = { ...input, value: both[1], unit: both[2] };
  const p = parseNumber(input.value ?? "");
  if (!p) return { ok: false, valueOk: false, ecf: false, notes: input.value?.trim() ? ["That answer isn't a number we can read."] : ["No answer given."] };
  const want = UNITS[unitKey(a.unit ?? "")] ?? ["", 1];
  const typedUnit = a.unitGiven ? (a.unit ?? "") : (input.unit ?? "");
  const got = unitOf(typedUnit);
  const sameKind = !!got && got[0] === want[0];
  // Her value in the answer's unit (converted if she used another unit of the same kind, e.g. km for m).
  const mine = (sameKind ? p.value * got![1] : p.value) / want[1];
  const slackOf = (t: number) => Math.max(a.tol ?? 0, (halfUnit(p) * (sameKind ? got![1] : 1)) / want[1], 0.011 * Math.abs(t));
  const matches = (t: number, v: number) => Math.abs(v - t) <= slackOf(t) + 1e-12;
  const check = (v: number, t: number) => (a.signed ? matches(t, v) : matches(Math.abs(t), Math.abs(v)));
  const targets = [a.value, ...(carried !== undefined ? [carried] : [])];
  const hit = targets.findIndex((t) => check(mine, t));
  const notes: string[] = [];
  if (hit < 0) {
    const bare = p.value;
    if (targets.some((t) => check(bare, t))) {
      // The right number, with no unit or the wrong one: the method marks stand, the answer mark is lost.
      notes.push(typedUnit.trim() ? `Right number, wrong unit: this needs ${a.unit}.` : "Right number, but no unit: an answer without its unit loses the answer mark.");
      return { ok: false, valueOk: true, ecf: false, notes, value: bare };
    }
    if (a.signed && targets.some((t) => matches(Math.abs(t), Math.abs(mine)))) {
      notes.push("Right size, wrong sign: the sign shows the direction.");
      return { ok: false, valueOk: false, ecf: false, notes, value: mine };
    }
    const other = a.unitGiven && want[0] !== "" ? Object.entries(UNITS).find(([u, [base, f]]) => base === want[0] && u !== a.unit && targets.some((t) => check((bare * f) / want[1], t))) : undefined;
    if (other) notes.push(`That is the right amount in ${other[0]}, but the question asks for ${a.unit}.`);
    else if (want[0] === "" && targets.some((t) => check(bare / 100, t))) notes.push("As a decimal this is " + bare / 100 + ": write a percentage with %, or a decimal.");
    else notes.push("The value isn't right: check your working.");
    return { ok: false, valueOk: false, ecf: false, notes, value: mine };
  }
  const target = targets[hit];
  const ecf = hit === 1 && !check(mine, a.value);
  let ok = true;
  const exact = Math.abs(Math.abs(mine) - Math.abs(target)) <= 1e-9 * Math.max(1, Math.abs(target));
  if (!exact && sigFigsOf(p) < 2) {
    notes.push("Too few significant figures: give at least 2 (for example 0.60, not 0.6).");
    ok = false;
  }
  if (a.unit && !a.unitGiven && want[0] !== "") {
    if (!typedUnit.trim()) {
      notes.push("No unit: an answer without its unit loses the answer mark.");
      ok = false;
    } else if (!sameKind) {
      notes.push(`Wrong unit: this needs ${a.unit}.`);
      ok = false;
    }
  }
  if (ecf && ok) notes.push("Worked out correctly from your earlier answer, so it scores (error carried forward).");
  return { ok, valueOk: true, ecf, notes, value: mine };
}

/** Marks a calculation. `carried` holds her earlier parts' answers (p1, p2 …) for error carried forward. */
export function markCalc(scheme: CalcScheme, work: string, inputs: CalcInput[], carried: Carried = {}): CalcResult {
  const vars: Carried = { ...carried };
  const answers: AnswerMark[] = scheme.answers.map((a, i) => {
    let m: AnswerMark;
    if ("choices" in a) {
      const ok = inputs[i]?.choice === a.correct;
      m = { ok, valueOk: ok, ecf: false, notes: inputs[i]?.choice === undefined ? ["No choice made."] : ok ? [] : ["That conclusion doesn't follow."] };
      // A conclusion drawn correctly from her own wrong value still scores.
      if (!ok && a.ecf && inputs[i]?.choice !== undefined) {
        const c = evalExpr(a.ecf, vars);
        if (c !== undefined && inputs[i].choice === c) m = { ok: true, valueOk: true, ecf: true, notes: ["Correct conclusion from your own value (error carried forward)."] };
      }
    } else {
      const c = a.ecf ? evalExpr(a.ecf, vars) : undefined;
      m = markValue(a, inputs[i] ?? {}, c);
    }
    if (m.value !== undefined) vars[`a${i + 1}`] = m.value;
    return m;
  });
  const numbers = numbersIn(work);
  // How each method mark is found: by a number (substitution, value) or by the equation.
  const byNum = (s: CalcStep): boolean => {
    if (s.sub && (Array.isArray(s.sub) ? s.sub : [s.sub]).some((x) => hasSubstitution(work, x))) return true;
    if (s.value !== undefined && numbers.some((n) => near(n, Math.abs(s.value!)))) return true;
    if (s.ecf) {
      const c = evalExpr(s.ecf, vars);
      if (c !== undefined && numbers.some((n) => near(n, Math.abs(c)))) return true;
    }
    return false;
  };
  const byNumber = (scheme.method ?? []).map(byNum);
  const steps = (scheme.method ?? []).map((s, i) => byNumber[i] || (!!s.eq && hasEquation(work, s.eq)));
  (scheme.method ?? []).forEach((s, i, all) => {
    const forI = s.for ?? 0;
    if (answers[forI]?.valueOk) steps[i] = true;
    // A correct substitution or value later on implies the equation (as "implied" in a mark scheme).
    if (!steps[i] && s.eq && all.some((t, j) => j > i && (t.for ?? 0) === forI && byNumber[j])) steps[i] = true;
  });
  const got = answers.filter((a) => a.ok).length + steps.filter(Boolean).length;
  return { answers, steps, got, max: scheme.answers.length + (scheme.method?.length ?? 0) };
}

/** Her first numerical answer to a part, in the part's answer unit (for later parts to carry forward). */
export function firstValue(scheme: CalcScheme, r: CalcResult): number | undefined {
  const i = scheme.answers.findIndex((a) => "value" in a);
  return i < 0 ? undefined : r.answers[i]?.value;
}
