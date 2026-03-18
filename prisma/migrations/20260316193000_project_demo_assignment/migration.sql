ALTER TABLE "projects"
ADD COLUMN "demoPageId" TEXT;

CREATE INDEX "projects_demoPageId_idx" ON "projects"("demoPageId");

ALTER TABLE "projects"
ADD CONSTRAINT "projects_demoPageId_fkey"
FOREIGN KEY ("demoPageId") REFERENCES "DemoPage"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;
