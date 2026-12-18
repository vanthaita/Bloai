import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { getCachedData, CACHE_TTL } from "@/lib/redis";
import { readBlogViews, recordBlogView } from "@/server/blog-views";

const viewInput = z.object({ slug: z.string().min(1).max(500) });

export const blogViewProcedures = {
  viewCount: publicProcedure.input(viewInput)
    .mutation(({ input }) => recordBlogView(decodeURIComponent(input.slug))),
  getViews: publicProcedure.input(viewInput)
    .query(({ input }) => readBlogViews(decodeURIComponent(input.slug))),
};

export const viewsRouter = createTRPCRouter({
  ...blogViewProcedures,

  getLeaderBoard: publicProcedure
    .input(
      z.object({
        authorLimit: z.number().int().positive().optional().default(5),
        blogLimit: z.number().int().positive().optional().default(5),
      })
    )
    .query(async ({ input, ctx }) => {
      return getCachedData(
        `leaderboard:${input.authorLimit}:${input.blogLimit}`,
        async () => {
          const topAuthors = await ctx.db.user.findMany({
            take: input.authorLimit,
            orderBy: { blogs: { _count: "desc" } },
            select: {
              id: true,
              name: true,
              image: true,
              _count: { select: { blogs: true } },
            },
          });

          const topViewedBlogs = await ctx.db.blog.findMany({
            take: input.blogLimit,
            orderBy: { views: "desc" },
            select: {
              id: true,
              title: true,
              views: true,
              slug: true,
              author: { select: { name: true } },
              publishDate: true,
            },
          });

          return {
            topAuthors: topAuthors.map((author) => ({
              id: author.id,
              name: author.name || "Ẩn danh",
              blogCount: author._count.blogs,
              avatar: author.image || "",
            })),
            topViewedBlogs: topViewedBlogs.map((blog) => ({
              id: blog.id,
              title: blog.title,
              views: blog.views,
              author: blog.author.name || "Ẩn danh",
              slug: blog.slug,
              publish_day: blog.publishDate,
            })),
          };
        },
        CACHE_TTL.LEADERBOARD
      );
    }),
});
