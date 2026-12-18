import { syncBlogViews } from "@/server/blog-views";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const updated = await syncBlogViews();
  return Response.json({ updated });
}
