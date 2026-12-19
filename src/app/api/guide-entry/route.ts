import { findTool } from "@/lib/workbench/tools";
import { countWorkbenchEvent } from "@/server/workbench-metrics";

export async function POST(request: Request) {
  const url = new URL(request.url);
  if (request.headers.get("origin") !== url.origin) return new Response(null, {status:403});
  const slug = url.searchParams.get("slug") ?? "";
  if (!findTool(slug)) return new Response(null, {status:404});
  const recorded = await countWorkbenchEvent("entry", slug);
  return new Response(null, {status: recorded ? 204 : 503});
}
