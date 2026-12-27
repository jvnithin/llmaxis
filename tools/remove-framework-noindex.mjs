import fs from "fs";
import path from "path";

// Next.js injects this tag on 404 responses, including in the RSC payload that
// can restore the tag after hydration. Strip both forms from generated output.
const REPLACEMENTS = [
  [/<meta\s+name="robots"\s+content="noindex"\s*\/?>/gi, ""],
  [/\[\\"\$\\",\\"meta\\",null,\{\\"name\\":\\"robots\\",\\"content\\":\\"noindex\\"\}\],/g, ""],
  [/\["\$","meta",null,\{"name":"robots","content":"noindex"\}\],/g, ""],
];

const ROOTS = ["out", path.join(".next", "server")];
const EXTENSIONS = new Set([".html", ".txt"]);

function walk(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath, files);
    else if (EXTENSIONS.has(path.extname(entry.name))) files.push(fullPath);
  }
  return files;
}

for (const root of ROOTS) {
  for (const filePath of walk(path.join(process.cwd(), root))) {
    const original = fs.readFileSync(filePath, "utf8");
    if (!original.includes("noindex")) continue;
    let next = original;
    for (const [pattern, replacement] of REPLACEMENTS) {
      next = next.replace(pattern, replacement);
    }
    if (next !== original) fs.writeFileSync(filePath, next);
  }
}
