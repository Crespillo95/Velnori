-- Link quote requests to real clients/projects and preserve request metadata for admin workflows.
ALTER TABLE "QuoteRequest"
ADD COLUMN "userId" TEXT,
ADD COLUMN "projectId" TEXT,
ADD COLUMN "serviceSelection" TEXT,
ADD COLUMN "source" TEXT,
ADD COLUMN "originPath" TEXT,
ADD COLUMN "originQuery" TEXT,
ADD COLUMN "originUrl" TEXT;

CREATE INDEX "QuoteRequest_email_createdAt_idx" ON "QuoteRequest"("email", "createdAt");
CREATE INDEX "QuoteRequest_userId_createdAt_idx" ON "QuoteRequest"("userId", "createdAt");
CREATE INDEX "QuoteRequest_projectId_createdAt_idx" ON "QuoteRequest"("projectId", "createdAt");

ALTER TABLE "QuoteRequest"
ADD CONSTRAINT "QuoteRequest_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;

ALTER TABLE "QuoteRequest"
ADD CONSTRAINT "QuoteRequest_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "projects"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;

UPDATE "QuoteRequest" AS qr
SET "userId" = u."id"
FROM "User" AS u
WHERE qr."userId" IS NULL
  AND LOWER(qr."email") = LOWER(u."email")
  AND u."role" = 'CLIENT';
