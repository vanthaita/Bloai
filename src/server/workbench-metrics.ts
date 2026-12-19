import { redis } from "@/lib/redis";

export async function countWorkbenchEvent(kind: "use" | "entry", slug: string) {
  if (!redis) return false;
  // The calendar day in Vietnam is UTC+07:00 year-round.
  const day = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
  const key = "bloai:workbench:v1:" + day;
  try {
    const transaction = redis.multi();
    transaction.hincrby(key, kind + ":" + slug, 1);
    transaction.expire(key, 90 * 86400);
    await transaction.exec();
    return true;
  } catch {
    console.error("Workbench analytics write failed");
    return false;
  }
}
