/**
 * Prints each /specs/<id> page to public/specs/<file>.pdf.
 *
 *   npm run dev            # in one terminal
 *   npm run specs          # in another
 *
 * Uses the Chrome or Edge already installed, headless — no extra dependency.
 * Package ids and file names are read from src/lib/pricing.ts so they can't
 * drift. Set SPECS_BASE to print from somewhere other than localhost:3000,
 * and CHROME_PATH if your browser lives somewhere unusual.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.env.SPECS_BASE ?? "http://localhost:3000";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH.");
  process.exit(1);
}

const pricing = readFileSync(join(root, "src/lib/pricing.ts"), "utf8");
const specs = [...pricing.matchAll(/(\w+): \{\s*file: "([^"]+)"/g)].map((m) => ({
  id: m[1],
  file: m[2],
}));
if (!specs.length) {
  console.error("Found no spec sheets in pricing.ts");
  process.exit(1);
}

const outDir = join(root, "public/specs");
mkdirSync(outDir, { recursive: true });

for (const { id, file } of specs) {
  const out = join(outDir, file);
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${out}`,
      `${base}/specs/${id}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`${file}  ${(statSync(out).size / 1024).toFixed(0)} KB`);
}
