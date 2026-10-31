import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

for (const [value, expected] of [[undefined, false], ["false", false], ["TRUE", false], ["true", true]]) {
  const env = { ...process.env };
  delete env.RESEARCH_PUBLIC;
  if (value !== undefined) env.RESEARCH_PUBLIC = value;
  const result = spawnSync(process.execPath, ["--experimental-strip-types", "--input-type=module", "-e",
    'import { researchPublic } from "./src/lib/feature-flags.ts"; console.log(researchPublic);'], { env, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), String(expected));
}

// Run after a locked production build: node scripts/verify-research-lock.mjs
const researchPage = await readFile("out/research.html", "utf8");
assert.ok(researchPage.includes("Coming soon."), "Locked route must show the publication notice");
const sitemap = await readFile("out/sitemap.xml", "utf8");
assert.ok(!sitemap.includes("/research"), "Locked research must be absent from sitemap");
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await inspect(path);
    else {
      if (entry.name.endsWith(".xlsx")) {
        assert.equal((await readFile(path)).length, 0, `Workbook leaked: ${path}`);
      }
      if (/\.(js|html|txt)$/.test(entry.name)) {
        const text = await readFile(path, "utf8");
        assert.ok(!text.includes("What the two waves show"), `Findings leaked: ${path}`);
        assert.ok(!text.includes("research_finding_opened"), `Dashboard leaked: ${path}`);
      }
    }
  }
}
await inspect("out");
console.log("Research flag defaults and locked export verified.");


