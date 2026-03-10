ALTER TABLE "DemoPage"
ADD COLUMN "sector" TEXT NOT NULL DEFAULT 'general',
ADD COLUMN "styleVariant" TEXT NOT NULL DEFAULT 'signature',
ADD COLUMN "layoutArchetype" TEXT NOT NULL DEFAULT 'premium-service',
ADD COLUMN "interactionProfile" TEXT NOT NULL DEFAULT 'smooth',
ADD COLUMN "ctaMode" TEXT NOT NULL DEFAULT 'consultation',
ADD COLUMN "navigationMode" TEXT NOT NULL DEFAULT 'minimal-back';
