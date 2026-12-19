import { countWorkbenchEvent } from "@/server/workbench-metrics";
import { findTool, compute, parseValue } from "@/lib/workbench/tools";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const tool = findTool((await params).slug);
  if (!tool) return Response.json({ error: "Không tìm thấy công cụ." }, { status: 404 });
  const query = new URL(request.url).searchParams;
  try {
    const a = parseValue(query.get("a"));
    const b = parseValue(query.get("b"));
    const value = compute(tool, a, b);
    if (request.method === "GET" && request.headers.get("purpose") !== "prefetch" && !request.headers.has("next-router-prefetch")) {
      await countWorkbenchEvent("use", tool.slug);
    }
    return Response.json({
      slug: tool.slug,
      inputs: { a, b },
      value,
      unit: tool.unit,
    });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Giá trị không hợp lệ." },
      { status: 400 },
    );
  }
}
