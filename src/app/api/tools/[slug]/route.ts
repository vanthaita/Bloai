import { findTool, compute, parseValue } from "@/lib/workbench/tools";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const tool = findTool((await params).slug);
  if (!tool)
    return Response.json({ error: "Không tìm thấy công cụ." }, { status: 404 });
  const query = new URL(request.url).searchParams;
  try {
    const a = parseValue(query.get("a"));
    const b = parseValue(query.get("b"));
    return Response.json({
      slug: tool.slug,
      inputs: { a, b },
      value: compute(tool, a, b),
      unit: tool.unit,
    });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Giá trị không hợp lệ." },
      { status: 400 },
    );
  }
}
