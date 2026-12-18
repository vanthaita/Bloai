ALTER TABLE "Blog" ADD COLUMN "bodyVersion" UUID;
CREATE UNIQUE INDEX "Blog_bodyVersion_key" ON "Blog"("bodyVersion");
