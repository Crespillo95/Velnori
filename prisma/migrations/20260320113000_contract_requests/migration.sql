CREATE TABLE "contract_requests" (
  "id" TEXT NOT NULL,
  "userId" TEXT,
  "projectId" TEXT,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "companyName" TEXT NOT NULL,
  "companyLegalName" TEXT,
  "vatNumber" TEXT,
  "billingAddress" TEXT NOT NULL,
  "projectName" TEXT NOT NULL,
  "serviceType" TEXT NOT NULL,
  "recurringPlan" TEXT,
  "projectBrief" TEXT NOT NULL,
  "privacyConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
  "privacyConsentAcceptedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "contract_requests_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "contract_requests_email_createdAt_idx" ON "contract_requests"("email", "createdAt");
CREATE INDEX "contract_requests_userId_createdAt_idx" ON "contract_requests"("userId", "createdAt");
CREATE INDEX "contract_requests_projectId_createdAt_idx" ON "contract_requests"("projectId", "createdAt");

ALTER TABLE "contract_requests"
ADD CONSTRAINT "contract_requests_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "contract_requests"
ADD CONSTRAINT "contract_requests_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;
