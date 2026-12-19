import { tools, formula } from "@/lib/workbench/tools";
import { getCanonicalSiteUrl } from "@/lib/seo-url";

export const dynamic = "force-static";
export function GET() {
  return Response.json({
    version: 1,
    authentication: "none",
    method: "GET",
    openapi: getCanonicalSiteUrl() + "/api/tools/openapi",
    tools: tools.map((t) => ({
      slug: t.slug,
      name: t.title,
      category: t.group,
      description: t.scenario,
      inputs: { a: t.a, b: t.b },
      unit: t.unit,
      formula: formula(t),
      constraints: t.constraints,
      example:
        getCanonicalSiteUrl() +
        "/api/tools/" +
        t.slug +
        "?a=" +
        t.a.value +
        "&b=" +
        t.b.value,
    })),
  });
}
