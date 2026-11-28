import { createServer, defineConfig, type Plugin } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import react from "@vitejs/plugin-react";
import { writeManifest } from "./scripts/manifest.mjs";
import { site } from "./src/content/site";
import { iconSvg } from "./src/content/logo.mjs";

/** Keeps src/content/manifest.generated.json in step with the course files. */
function topicManifest(): Plugin {
  return {
    name: "topic-manifest",
    buildStart: () => writeManifest(),
    configureServer(server) {
      server.watcher.on("change", (file) => {
        if (file.includes("/src/courses/") && file.endsWith(".ts")) {
          writeManifest().catch((e: Error) => server.config.logger.error(e.message));
        }
      });
    },
  };
}

/**
 * Fills %SITE_URL% in index.html (link-preview tags need a full address). Netlify sets URL to the site's main
 * address during its build; SITE_URL can override it; otherwise site.url (src/content/site.ts).
 */
function siteUrl(): Plugin {
  const url = (process.env.SITE_URL ?? process.env.URL ?? site.url).replace(/\/$/, "");
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "site-url",
    transformIndexHtml: (html) =>
      html
        .replaceAll("%SITE_URL%", url)
        .replaceAll("%SITE_NAME%", esc(site.name))
        .replaceAll("%SITE_SHORT_NAME%", esc(site.shortName))
        .replaceAll("%SITE_DESCRIPTION%", esc(site.description))
        .replaceAll("%THEME_COLOR%", esc(site.themeColor)),
  };
}

/** The app manifest (installing the site on a phone) and the tab icon, written from src/content/site.ts and
 *  src/content/logo.mjs so the name and the logo each live in one place. */
function appManifest(): Plugin {
  const json = () =>
    JSON.stringify(
      {
        name: site.name,
        short_name: site.shortName,
        description: site.description,
        start_url: "/",
        display: "standalone",
        background_color: site.themeColor,
        theme_color: site.themeColor,
        icons: [
          { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
          { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          // Extra padding, so Android's round or squircle crop never cuts the bubble (scripts/make-images.mjs).
          { src: "/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
          { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      null,
      2,
    );
  return {
    name: "app-manifest",
    configureServer(server) {
      server.middlewares.use("/manifest.webmanifest", (_req, res) => {
        res.setHeader("Content-Type", "application/manifest+json");
        res.end(json());
      });
      server.middlewares.use("/icon.svg", (_req, res) => {
        res.setHeader("Content-Type", "image/svg+xml");
        res.end(iconSvg(site.themeColor));
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: json() });
      // The browser-tab icon, drawn from src/content/logo.mjs (there's no copy in public/).
      this.emitFile({ type: "asset", fileName: "icon.svg", source: iconSvg(site.themeColor) });
    },
  };
}

/**
 * After the build: plain HTML copies of the info pages (/about, /contact, /terms, /privacy, /refunds), plus
 * sitemap.xml and robots.txt (gaps 1 and 2 in docs/launch-plan.md). The pages are rendered by src/static-pages.tsx
 * from the same components as the in-app pages, inside dist/index.html's <head> (fonts, icons, styles) without the
 * app's script. Links to app pages become "/#/…"; links between info pages become "/terms" and so on.
 */
function staticPages(): Plugin {
  let outDir = "dist";
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      // Always the real address (not a netlify.app preview), so canonical links and the sitemap point at it.
      const base = site.url.replace(/\/$/, "");
      const server = await createServer({
        configFile: false,
        appType: "custom",
        logLevel: "error",
        server: { middlewareMode: true, hmr: false },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const mod = await server.ssrLoadModule("/src/static-pages.tsx");
        const shell = await readFile(join(outDir, "index.html"), "utf8");
        const head = shell
          .slice(shell.indexOf("<head>") + 6, shell.indexOf("</head>"))
          .replace(/\s*<script type="module"[^>]*><\/script>/g, "")
          .replace(/\s*<link rel="modulepreload"[^>]*>/g, "")
          .replace(/\s*<title>[\s\S]*?<\/title>/, "")
          .replace(/\s*<!--[\s\S]*?-->/g, "")
          .replace(/\s*<meta property="og:url"[^>]*>/, "");
        const ids: string[] = mod.infoPages.map((p: { id: string }) => p.id);
        const linkFix = (html: string) =>
          html.replace(/href="#\/([^"]*)"/g, (_m, path: string) =>
            ids.includes(path) ? `href="/${path}"` : `href="/#/${path}"`,
          );
        const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
        // Keep the dark theme if the learner chose it in the app.
        const themeScript = `<script>try{if(localStorage.getItem(${JSON.stringify(mod.themeKey)})==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}</script>`;
        for (const id of ids) {
          const { title, body } = mod.renderInfoPage(id);
          const url = `${base}/${id}`;
          const html = `<!doctype html>
<html lang="en" data-theme="light" data-look="paper" data-design="clinic">
  <head>${head}
    <meta property="og:url" content="${url}" />
    <link rel="canonical" href="${url}" />
    <title>${esc(title)} · ${esc(site.name)}</title>
    ${themeScript}
  </head>
  <body>
    ${linkFix(body)}
  </body>
</html>
`;
          // "terms.html": Netlify serves it at /terms (vite preview too).
          await writeFile(join(outDir, `${id}.html`), html);
        }
        const urls = ["", ...ids].map((id) => `  <url><loc>${base}/${id}</loc></url>`).join("\n");
        await writeFile(
          join(outDir, "sitemap.xml"),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        );
        await writeFile(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig({
  plugins: [topicManifest(), siteUrl(), appManifest(), staticPages(), react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries rarely change, so keep them in their own long-cached files:
        // a content or app update then doesn't make students re-download them.
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
        },
      },
    },
  },
});
