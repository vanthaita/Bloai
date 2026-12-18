import { createHash, randomUUID } from "node:crypto";
import { Prisma, PrismaClient } from "@prisma/client";
import { env } from "@/env";

const secondaryUrl = env.DATABASE_URL_SECONDARY;
const writePercent = env.BLOG_SECONDARY_WRITE_PERCENT ?? (secondaryUrl ? 50 : 0);

function endpoint(url: string) {
  const parsed = new URL(url);
  return parsed.hostname.replace(/-pooler(?=\.)/, "");
}

if (secondaryUrl && endpoint(secondaryUrl) === endpoint(env.DATABASE_URL)) {
  throw new Error("Blog body storage requires a separate PostgreSQL endpoint");
}
if (writePercent > 0 && !secondaryUrl) {
  throw new Error("Set DATABASE_URL_SECONDARY before enabling secondary blog writes");
}

let secondary: PrismaClient | undefined;
function bodyDb() {
  if (!secondaryUrl) throw new Error("DATABASE_URL_SECONDARY is required to read remote blog bodies");
  return secondary ??= new PrismaClient({ datasourceUrl: secondaryUrl });
}

export async function prepareBlogBody(
  content: string,
  location: { slug: string } | { bodyVersion: string | null },
) {
  const useSecondary = "slug" in location
    ? createHash("sha256").update(location.slug).digest().readUInt32BE(0) / 2 ** 32 < writePercent / 100
    : location.bodyVersion !== null;

  if (!useSecondary) return { content, bodyVersion: null };

  if ("bodyVersion" in location && location.bodyVersion) {
    const current = await bodyDb().$queryRaw<{ unchanged: boolean }[]>`
      SELECT "content" = ${content} AS unchanged
      FROM "BlogBody" WHERE "version" = ${location.bodyVersion}::uuid
    `;
    if (current[0]?.unchanged) return { content: "", bodyVersion: location.bodyVersion };
  }

  // Publish the pointer in the primary transaction only after this immutable body is stored.
  const bodyVersion = randomUUID();
  await bodyDb().$executeRaw`
    INSERT INTO "BlogBody" ("version", "content") VALUES (${bodyVersion}::uuid, ${content})
  `;
  return { content: "", bodyVersion };
}

export function exposeBlogBody<T extends { bodyVersion: string | null; content: string }>(
  { bodyVersion: _bodyVersion, ...blog }: T,
  content = blog.content,
) {
  return { ...blog, content };
}

export async function hydrateBlogBodies<T extends { bodyVersion: string | null; content: string }>(blogs: T[]) {
  const versions = blogs.flatMap(({ bodyVersion }) => bodyVersion ? [bodyVersion] : []);
  const bodies = versions.length ? await bodyDb().$queryRaw<{ version: string; content: string }[]>`
    SELECT "version", "content" FROM "BlogBody"
    WHERE "version" IN (${Prisma.join(versions.map((version) => Prisma.sql`${version}::uuid`))})
  ` : [];
  const contentByVersion = new Map(bodies.map(({ version, content }) => [version, content]));
  return blogs.map((blog) => {
    if (!blog.bodyVersion) return exposeBlogBody(blog);
    const content = contentByVersion.get(blog.bodyVersion);
    if (content === undefined) throw new Error("A published blog body is missing from secondary storage");
    return exposeBlogBody(blog, content);
  });
}

export async function hydrateBlogBody<T extends { bodyVersion: string | null; content: string }>(blog: T) {
  const [hydrated] = await hydrateBlogBodies([blog]);
  if (!hydrated) throw new Error("Could not load blog body");
  return hydrated;
}

export async function findMatchingBodyVersions(query: string) {
  if (!secondaryUrl) return [];
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const rows = await bodyDb().$queryRaw<{ version: string }[]>`
    SELECT "version" FROM "BlogBody" WHERE "content" ILIKE ${pattern}
  `;
  return rows.map(({ version }) => version);
}
