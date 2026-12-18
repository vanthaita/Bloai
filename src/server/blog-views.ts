import { unstable_cache } from "next/cache";
import { db } from "@/server/db";
import { secondaryDb } from "@/server/secondary-db";

const getViewTarget = unstable_cache(
  (slug: string) =>
    db.blog.findUnique({
      where: { slug },
      select: { id: true, views: true, syncedViewCount: true },
    }),
  ["blog-view-target"],
  { revalidate: 6 * 60 * 60, tags: ["blog"] },
);

export async function recordBlogView(slug: string) {
  if (!secondaryDb) {
    const [blog] = await db.$queryRaw<{ views: number }[]>`
      UPDATE "Blog" SET "views" = "views" + 1 WHERE "slug" = ${slug} RETURNING "views"
    `;
    return blog?.views ?? 0;
  }

  const blog = await getViewTarget(slug);
  if (!blog) return 0;

  const [result] = await secondaryDb.$queryRaw<{ total: number }[]>`
    INSERT INTO "BlogViewCounter" ("blogId", "total") VALUES (${blog.id}, 1)
    ON CONFLICT ("blogId") DO UPDATE SET "total" = "BlogViewCounter"."total" + 1
    RETURNING "total"
  `;
  return blog.views + Math.max(0, (result?.total ?? 0) - blog.syncedViewCount);
}

export async function readBlogViews(slug: string) {
  if (!secondaryDb) {
    const blog = await db.blog.findUnique({ where: { slug }, select: { views: true } });
    return blog?.views ?? 0;
  }

  const blog = await getViewTarget(slug);
  if (!blog) return 0;

  try {
    const [result] = await secondaryDb.$queryRaw<{ total: number }[]>`
      SELECT "total" FROM "BlogViewCounter" WHERE "blogId" = ${blog.id}
    `;
    return blog.views + Math.max(0, (result?.total ?? 0) - blog.syncedViewCount);
  } catch (error) {
    console.error("Could not read live blog views from secondary PostgreSQL", error);
    return blog.views;
  }
}

export async function syncBlogViews() {
  if (!secondaryDb) return 0;

  const totals = await secondaryDb.$queryRaw<{ blogId: string; total: number }[]>`
    SELECT "blogId", "total" FROM "BlogViewCounter"
  `;
  if (!totals.length) return 0;

  // Reapplying the same or an older snapshot leaves the primary counters unchanged.
  return db.$executeRaw`
    UPDATE "Blog" AS blog
    SET "views" = blog."views" + (snapshot.total - blog."syncedViewCount"),
        "syncedViewCount" = snapshot.total
    FROM jsonb_to_recordset(${JSON.stringify(totals)}::jsonb) AS snapshot("blogId" text, total integer)
    WHERE blog."id" = snapshot."blogId" AND blog."syncedViewCount" < snapshot.total
  `;
}
