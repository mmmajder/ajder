import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const slug = "r/is26-92-7f4c2d9a";

const publicPage = await readFile("out/research.html", "utf8");
assert.ok(
  publicPage.includes("Two waves."),
  "The public research route must contain the dashboard",
);

const conferencePage = await readFile(`out/${slug}.html`, "utf8");
assert.ok(
  conferencePage.includes("Two waves."),
  "The IS'26 route must contain the dashboard",
);
assert.ok(
  conferencePage.includes('name="robots" content="noindex, nofollow, nocache"'),
  "The IS'26 route must be noindex",
);

const sitemap = await readFile("out/sitemap.xml", "utf8");
assert.ok(sitemap.includes("/research"), "Public research must be present in sitemap");
assert.ok(!sitemap.includes(`/${slug}`), "IS'26 research must be absent from sitemap");

for (const filename of ["januar.xlsx", "drugi-talas.xlsx"]) {
  const file = await stat(`out/${slug}/data/${filename}`);
  assert.ok(file.size > 10_000, `${filename} was not exported below the unlisted path`);
}

console.log("Public research and unlisted IS'26 export verified.");
