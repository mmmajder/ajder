import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const researchFilenames = ["januar.xlsx", "drugi-talas.xlsx"] as const;
export type ResearchFilename = (typeof researchFilenames)[number];

export function isResearchFilename(filename: string): filename is ResearchFilename {
  return (researchFilenames as readonly string[]).includes(filename);
}

export async function researchWorkbookResponse(filename: ResearchFilename) {
  const file = await readFile(
    join(process.cwd(), "private", "research", filename),
  );

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  });
}
