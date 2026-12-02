import { createHash } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin, type UserConfig } from "vite";

const DEV_SERVER_PORT = 3001;
const BUILD_DIR = "build";
const INDEX_FILE = "index.html";
const NOT_FOUND_FILE = "404.html";
const NO_JEKYLL_FILE = ".nojekyll";
const JSON_LD_SCRIPT = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
// React sets CSS variables through style attributes.
const STYLE_SRC = "'self' 'unsafe-inline'";
const ANALYTICS_TOKEN_ENV = "VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN";
const ANALYTICS_TOKEN_PATTERN = /^[A-Za-z0-9_-]{20,80}$/;
const BEACON_SCRIPT = "https://static.cloudflareinsights.com/beacon.min.js";
const BEACON_CONNECT = "https://cloudflareinsights.com";

// The site token is written into public HTML. It is not an account API token.
export default defineConfig(({ mode }) => siteConfig(analyticsToken(mode)));

function siteConfig(token: string): UserConfig {
  return {
    plugins: [react(), analyticsPlugin(token), githubPagesPlugin()],
    server: {
      port: DEV_SERVER_PORT,
      strictPort: true,
      warmup: { clientFiles: ["./src/index.tsx", "./src/App.tsx"] },
    },
    preview: { port: DEV_SERVER_PORT, strictPort: true },
    base: "/",
    build: {
      outDir: BUILD_DIR,
      emptyOutDir: true,
      target: "baseline-widely-available",
      minify: "oxc",
      cssMinify: "lightningcss",
      cssCodeSplit: false,
      sourcemap: false,
      modulePreload: { polyfill: false },
    },
  };
}

function analyticsToken(mode: string): string {
  const value = loadEnv(mode, process.cwd())[ANALYTICS_TOKEN_ENV]?.trim() ?? "";
  if (!value) return "";
  if (ANALYTICS_TOKEN_PATTERN.test(value)) return value;
  throw new Error(`${ANALYTICS_TOKEN_ENV} must be the site token from the Web Analytics snippet.`);
}

function analyticsPlugin(token: string): Plugin {
  return {
    name: "cloudflare-web-analytics",
    transformIndexHtml(html) {
      return withBeacon(html, token);
    },
  };
}

function withBeacon(html: string, token: string): string {
  if (!token || html.includes(BEACON_SCRIPT)) return html;
  const beacon = `<script type="module" src="${BEACON_SCRIPT}" data-cf-beacon='${beaconPayload(token)}'></script>`;
  return html.replace("</body>", `    ${beacon}\n  </body>`);
}

function beaconPayload(token: string): string {
  return JSON.stringify({ token });
}

function githubPagesPlugin(): Plugin {
  return { name: "github-pages", apply: "build", closeBundle: publishForGitHubPages };
}

function publishForGitHubPages(): void {
  const buildDir = resolve(process.cwd(), BUILD_DIR);
  const indexHtml = resolve(buildDir, INDEX_FILE);
  if (!existsSync(indexHtml)) return;
  const secured = withContentSecurityPolicy(readFileSync(indexHtml, "utf8"));
  writeFileSync(indexHtml, secured);
  copyFileSync(indexHtml, resolve(buildDir, NOT_FOUND_FILE));
  writeFileSync(resolve(buildDir, NO_JEKYLL_FILE), "");
}

function withContentSecurityPolicy(html: string): string {
  if (html.includes("Content-Security-Policy")) return html;
  const meta = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(html)}" />`;
  const charset = `<meta charset="utf-8" />`;
  return html.replace(charset, `${charset}\n    ${meta}`);
}

function contentSecurityPolicy(html: string): string {
  const scriptSrc = scriptSources(html).join(" ");
  return `default-src 'self'; base-uri 'self'; object-src 'none'; style-src ${STYLE_SRC}; script-src ${scriptSrc}${beaconConnect(html)}`;
}

function scriptSources(html: string): string[] {
  const sources = ["'self'", ...scriptHashes(html)];
  if (html.includes(BEACON_SCRIPT)) sources.push(BEACON_SCRIPT);
  return sources;
}

function beaconConnect(html: string): string {
  if (!html.includes(BEACON_SCRIPT)) return "";
  return `; connect-src 'self' ${BEACON_CONNECT}`;
}

function scriptHashes(html: string): string[] {
  const hashes: string[] = [];
  for (const match of html.matchAll(JSON_LD_SCRIPT)) {
    const body = match[1];
    if (body) hashes.push(`'sha256-${sha256(body)}'`);
  }
  return hashes;
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("base64");
}
