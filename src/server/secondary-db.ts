import { PrismaClient } from "@prisma/client";
import { env } from "@/env";

function endpoint(url: string) {
  return new URL(url).hostname.replace(/-pooler(?=\.)/, "");
}

const url = env.DATABASE_URL_SECONDARY;

if (url && endpoint(url) === endpoint(env.DATABASE_URL)) {
  throw new Error("Secondary storage requires a separate PostgreSQL endpoint");
}

export const secondaryDb = url ? new PrismaClient({ datasourceUrl: url }) : undefined;
