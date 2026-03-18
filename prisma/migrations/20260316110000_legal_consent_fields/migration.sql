ALTER TABLE "Lead"
ADD COLUMN "privacyConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "privacyConsentAcceptedAt" TIMESTAMP(3);

ALTER TABLE "ContactMessage"
ADD COLUMN "privacyConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "privacyConsentAcceptedAt" TIMESTAMP(3);

ALTER TABLE "QuoteRequest"
ADD COLUMN "privacyConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "privacyConsentAcceptedAt" TIMESTAMP(3);

ALTER TABLE "MeetingBooking"
ADD COLUMN "privacyConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "privacyConsentAcceptedAt" TIMESTAMP(3);
