import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const dataPath = "r/is26-92-7f4c2d9a/data";

const researchPage = await readFile("out/research.html", "utf8");
assert.ok(
  researchPage.includes("Two waves."),
  "The public research route must contain the dashboard",
);
assert.ok(
  !researchPage.includes('name="robots" content="noindex'),
  "The public research route must be indexable",
);

const sitemap = await readFile("out/sitemap.xml", "utf8");
assert.ok(
  sitemap.includes("https://ajder.dev/research"),
  "Public research must be included in the sitemap",
);

for (const filename of ["januar.xlsx", "drugi-talas.xlsx"]) {
  const file = await stat(`out/${dataPath}/${filename}`);
  assert.ok(file.size > 10_000, `${filename} was not exported for the public dashboard`);
}

console.log("Public research export verified.");
