import {
  isResearchFilename,
  researchFilenames,
  researchWorkbookResponse,
} from "@/lib/research-files";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return researchFilenames.map((filename) => ({ filename }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  if (!isResearchFilename(filename)) {
    return new Response(null, { status: 404 });
  }

  return researchWorkbookResponse(filename);
}
