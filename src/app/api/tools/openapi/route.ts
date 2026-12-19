import { tools } from "@/lib/workbench/tools";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

export const dynamic = "force-static";
export function GET() {
  const paths = Object.fromEntries(
    tools.map((t) => [
      "/api/tools/" + t.slug,
      {
        get: {
          operationId: t.slug.replaceAll("-", "_"),
          summary: t.title,
          description: t.scenario + " " + t.caution,
          tags: [t.group],
          parameters: (["a", "b"] as const).map((k) => ({
            name: k,
            in: "query",
            required: true,
            description: t[k].label,
            example: t[k].value,
            schema: {
              type: (
                k === "a" ? t.constraints.integerA : t.constraints.integerB
              )
                ? "integer"
                : "number",
              minimum: 0,
              ...(k === "b" && t.constraints.positiveB
                ? { exclusiveMinimum: true }
                : {}),
              maximum: (
                k === "a" ? t.constraints.percentA : t.constraints.percentB
              )
                ? 100
                : Number.MAX_SAFE_INTEGER,
            },
          })),
          responses: {
            "200": {
              description: "Kết quả theo đơn vị " + t.unit,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["slug", "inputs", "value", "unit"],
                    properties: {
                      slug: { type: "string" },
                      inputs: {
                        type: "object",
                        properties: {
                          a: { type: "number" },
                          b: { type: "number" },
                        },
                      },
                      value: { type: "number" },
                      unit: { type: "string" },
                    },
                  },
                },
              },
            },
            "400": { description: "Invalid inputs or result out of range" },
          },
        },
      },
    ]),
  );
  return Response.json({
    openapi: "3.0.3",
    info: { title: "Bloai Tools", version: "1.0.0" },
    servers: [{ url: getCanonicalSiteUrl() }],
    paths,
  });
}
