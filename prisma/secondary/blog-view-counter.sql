CREATE TABLE IF NOT EXISTS "BlogViewCounter" (
    "blogId" TEXT PRIMARY KEY,
    "total" INTEGER NOT NULL CHECK ("total" > 0)
);
