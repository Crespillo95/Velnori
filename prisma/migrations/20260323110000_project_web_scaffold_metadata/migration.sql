ALTER TABLE "projects"
ADD COLUMN "webCreatedAt" TIMESTAMP(3),
ADD COLUMN "webEntryPath" TEXT,
ADD COLUMN "webAccessPath" TEXT;
