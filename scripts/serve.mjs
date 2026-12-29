// Local preview of the static export in out/ (run `npm run build` first), behaving like Netlify:
//  - /path/ serves /path/index.html, unknown paths serve 404.html with status 404
//  - the [[headers]] rules from netlify.toml are applied, so CSP problems show up locally
//  - on Windows, Next.js writes some prefetch files as nested folders (__next.a/b.txt) instead of the flat
//    names a Linux build produces (__next.a.b.txt); requests for the flat name are mapped to the nested file
// Usage: node scripts/serve.mjs [port]   (default 4000)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const port = Number(process.argv[2] || process.env.PORT || 4000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".woff2": "font/woff2",
  ".json": "application/json", ".ico": "image/x-icon",
};

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error("out/ is missing or incomplete. Run `npm run build` first.");
  process.exit(1);
}

// Minimal netlify.toml [[headers]] parser: `for = "..."` starts a rule, `Key = "value"` lines add headers.
const rules = [];
let current = null;
for (const line of fs.readFileSync("netlify.toml", "utf8").split(/\r?\n/)) {
  if (/^\s*\[\[headers\]\]/.test(line)) { current = { pattern: null, values: {} }; rules.push(current); continue; }
  if (/^\s*\[(?!\[|headers\.values)/.test(line)) { current = null; continue; }
  if (!current) continue;
  const forMatch = line.match(/^\s*for\s*=\s*"([^"]+)"/);
  if (forMatch) {
    const escaped = forMatch[1].replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    current.pattern = new RegExp(`^${escaped}$`);
    continue;
  }
  const kv = line.match(/^\s*([A-Za-z-]+)\s*=\s*"(.*)"\s*$/);
  if (kv) current.values[kv[1]] = kv[2];
}
const headersFor = (p) => Object.assign({}, ...rules.filter((r) => r.pattern?.test(p)).map((r) => r.values));

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    for (const [k, v] of Object.entries(headersFor(urlPath))) res.setHeader(k, v);
    let file = path.join(root, urlPath);
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    try { if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html"); } catch {}
    if (!fs.existsSync(file) && fs.existsSync(`${file}.html`)) file += ".html";
    const base = path.basename(file);
    if (!fs.existsSync(file) && base.startsWith("__next.") && base.endsWith(".txt")) {
      const parts = base.slice(7, -4).split(".");
      const nested = path.join(path.dirname(file), `__next.${parts[0]}`, ...parts.slice(1)) + ".txt";
      if (fs.existsSync(nested)) file = nested;
    }
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "Content-Type": types[".html"] });
      fs.createReadStream(path.join(root, "404.html")).pipe(res);
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`Previewing out/ at http://localhost:${port}`));
