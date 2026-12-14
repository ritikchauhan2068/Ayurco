import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");

if (!fs.existsSync(standaloneDir)) {
  console.warn("[postbuild] .next/standalone not found; skipping standalone patch.");
  process.exit(0);
}

// 1. Copy .next/static into standalone bundle so production CSS/JS chunks load
const staticSrc = path.join(rootDir, ".next", "static");
const staticDest = path.join(standaloneDir, ".next", "static");
if (fs.existsSync(staticSrc)) {
  fs.cpSync(staticSrc, staticDest, { recursive: true, force: true });
}

// 2. Copy public assets into standalone bundle so media and icons load
const publicSrc = path.join(rootDir, "public");
const publicDest = path.join(standaloneDir, "public");
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, publicDest, { recursive: true, force: true });
}

// 3. Force 0.0.0.0 binding in standalone server.js so container HOSTNAME env vars
// (e.g. Cloud Run revision hostnames) never cause ENOTFOUND startup crashes.
const serverPath = path.join(standaloneDir, "server.js");
if (fs.existsSync(serverPath)) {
  const original = fs.readFileSync(serverPath, "utf8");
  const patched = original.replace(
    /const hostname = process\.env\.HOSTNAME \|\| ['"]0\.0\.0\.0['"]/g,
    "const hostname = '0.0.0.0'"
  );
  if (patched === original && original.includes("process.env.HOSTNAME")) {
    throw new Error("[postbuild] Failed to patch hostname in .next/standalone/server.js");
  }
  fs.writeFileSync(serverPath, patched, "utf8");
}

// 4. Ensure standalone package.json `npm start` executes ./server.js directly
const standalonePkgPath = path.join(standaloneDir, "package.json");
if (fs.existsSync(standalonePkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(standalonePkgPath, "utf8"));
  pkg.scripts = {
    ...(pkg.scripts ?? {}),
    start: "HOSTNAME=0.0.0.0 node server.js",
  };
  fs.writeFileSync(standalonePkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");
}

console.log("[postbuild] Standalone server, static assets, and start script ready.");
