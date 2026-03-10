CREATE TABLE "CatalogCategory" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "description" TEXT NOT NULL,
  "shortDescription" TEXT,
  "coverImage" TEXT NOT NULL,
  "status" "PageStatus" NOT NULL DEFAULT 'PUBLISHED',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3)
);

CREATE TABLE "CatalogModel" (
  "id" TEXT PRIMARY KEY,
  "categoryId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "subtitle" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "visualStyle" TEXT NOT NULL,
  "thumbnailImage" TEXT NOT NULL,
  "coverImage" TEXT NOT NULL,
  "features" TEXT[] NOT NULL,
  "ctaLabel" TEXT NOT NULL,
  "status" "PageStatus" NOT NULL DEFAULT 'PUBLISHED',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3)
);

CREATE TABLE "DemoPage" (
  "id" TEXT PRIMARY KEY,
  "modelId" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "businessName" TEXT NOT NULL,
  "tagline" TEXT NOT NULL,
  "intro" TEXT NOT NULL,
  "heroImage" TEXT NOT NULL,
  "theme" TEXT NOT NULL,
  "sections" JSONB NOT NULL,
  "primaryCta" TEXT NOT NULL,
  "secondaryCta" TEXT,
  "status" "PageStatus" NOT NULL DEFAULT 'PUBLISHED',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3)
);

ALTER TABLE "CatalogModel" ADD CONSTRAINT "CatalogModel_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "CatalogCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "DemoPage" ADD CONSTRAINT "DemoPage_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "CatalogModel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
