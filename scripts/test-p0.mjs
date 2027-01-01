import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
const src = walk(path.join(root, "src"))
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");
assert(!src.includes("www.msns.edu.pk"), "canonical host must be apex");
assert(!src.includes("Official_LOGO"), "logo must not use /api/images proxy");
assert(read("public/robots.txt").includes("https://msns.edu.pk"));
assert(read("src/components/blocks/nav/Header.tsx").includes('src="/logo.svg"'));
assert(
  read("src/lib/media-keys.ts").includes('"gallery/"') &&
    !read("src/lib/media-keys.ts").includes("admissions/"),
  "admissions prefix must stay private",
);
assert(read("src/lib/admissions.ts").includes('CacheControl: "private, no-store"'));
assert(read("src/app/api/admission/apply/route.ts").includes("persistAdmission"));
assert(read("src/lib/gallery-auth.ts").includes("timingSafeEqual"));
assert(read("src/app/api/documents/[...slug]/route.ts").includes("validateDocumentSlug"));
console.log("p0 checks ok");
