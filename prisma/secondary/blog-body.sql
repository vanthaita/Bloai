CREATE TABLE IF NOT EXISTS "BlogBody" (
    "version" UUID PRIMARY KEY,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "BlogBody_createdAt_version_idx"
    ON "BlogBody" ("createdAt", "version");
