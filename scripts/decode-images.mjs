// The site photographs are also stored as base64 text chunks in
// assets/images/ so the project can be deployed through tooling that only
// accepts text files. This script (run automatically via predev/prebuild)
// reassembles them into public/images/. If the .webp files already exist
// and no chunks are present, it does nothing.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const srcDir = join(process.cwd(), "assets", "images");
const outDir = join(process.cwd(), "public", "images");

if (existsSync(srcDir)) {
  mkdirSync(outDir, { recursive: true });
  const names = new Set(
    readdirSync(srcDir)
      .filter((f) => f.includes(".b64."))
      .map((f) => f.split(".b64.")[0])
  );
  for (const name of names) {
    const chunks = readdirSync(srcDir)
      .filter((f) => f.startsWith(`${name}.b64.`))
      .sort()
      .map((f) => readFileSync(join(srcDir, f), "utf8").trim())
      .join("");
    writeFileSync(join(outDir, `${name}.webp`), Buffer.from(chunks, "base64"));
    console.log(`decoded public/images/${name}.webp`);
  }
}
