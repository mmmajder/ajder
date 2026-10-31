import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { researchPublic } from "@/lib/feature-flags";

export const dynamic = "force-static";
export const dynamicParams = false;
const filenames = ["januar.xlsx", "drugi-talas.xlsx"];

export function generateStaticParams() {
  return filenames.map((filename) => ({ filename }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  if (!researchPublic || !filenames.includes(filename)) {
    return new Response(null, { status: 404 });
  }
  const file = await readFile(join(process.cwd(), "private", "research", filename));
  return new Response(new Uint8Array(file), {
    headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  });
}
