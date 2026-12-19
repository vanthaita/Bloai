import entries from "./catalog.json";

export type Tool = (typeof entries)[number];
export const tools = entries;
export const groups = [...new Set(tools.map((tool) => tool.group))];
export function findTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

type Operation = { formula: string; run: (a: number, b: number) => number };
const operations: Record<string, Operation> = {
  div: { formula: "A ÷ B", run: (a, b) => a / b },
  mul: { formula: "A × B", run: (a, b) => a * b },
  sub: { formula: "A − B", run: (a, b) => a - b },
  ceil: { formula: "làm tròn lên (A ÷ B)", run: (a, b) => Math.ceil(a / b) },
  floor: {
    formula: "làm tròn xuống (A ÷ B)",
    run: (a, b) => Math.floor(a / b),
  },
  pct: { formula: "100 × A ÷ B", run: (a, b) => (100 * a) / b },
  needpct: {
    formula: "làm tròn lên (100 × A ÷ B)",
    run: (a, b) => Math.ceil((100 * a) / b),
  },
  ratio16: { formula: "A × B ÷ 16", run: (a, b) => (a * b) / 16 },
  mega: { formula: "A × B ÷ 1.000.000", run: (a, b) => (a * b) / 1e6 },
  halfsub: { formula: "(A − B) ÷ 2", run: (a, b) => (a - b) / 2 },
  bytes8: { formula: "A × B ÷ 8", run: (a, b) => (a * b) / 8 },
  mib: { formula: "A × B × 1.048.576", run: (a, b) => a * b * 1048576 },
  transfer: { formula: "8 × A ÷ B", run: (a, b) => (8 * a) / b },
  portion: { formula: "A × B ÷ 100", run: (a, b) => (a * b) / 100 },
  permillion: { formula: "A × B ÷ 1.000.000", run: (a, b) => (a * b) / 1e6 },
  permille: { formula: "1.000 × A ÷ B", run: (a, b) => (1000 * a) / b },
  imps: { formula: "1.000 × A ÷ B", run: (a, b) => (1000 * a) / b },
};
export const formula = (tool: Tool) => operations[tool.op]!.formula;
export const format = (n: number) =>
  n.toLocaleString("vi-VN", { maximumFractionDigits: 6 });
export function compute(tool: Tool, a: number, b: number) {
  if (
    ![a, b].every(
      (n) => Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER,
    )
  )
    throw new Error(
      "Giá trị phải là số hữu hạn, không âm, trong phạm vi số an toàn.",
    );
  if (
    (tool.constraints.integerA && !Number.isInteger(a)) ||
    (tool.constraints.integerB && !Number.isInteger(b))
  )
    throw new Error("Trường đếm phải là số nguyên.");
  if (tool.constraints.positiveB && b === 0)
    throw new Error("Giá trị B phải lớn hơn 0.");
  if (tool.constraints.subset && a > b)
    throw new Error("Số thuộc tập con không thể lớn hơn tổng số.");
  if (
    (tool.constraints.percentA && a > 100) ||
    (tool.constraints.percentB && b > 100)
  )
    throw new Error("Tỷ lệ đầu vào phải nằm trong khoảng 0 đến 100.");
  const value = operations[tool.op]!.run(a, b);
  if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)
    throw new Error("Kết quả vượt phạm vi tính an toàn.");
  return value;
}
export function parseValue(input: string | null) {
  if (input === null || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(input.trim()))
    throw new Error("Nhập số thập phân dùng dấu chấm, không kèm đơn vị.");
  return Number(input);
}
export const articleTitle = (t: Tool) => t.editorial.headline;
