/*
  Warnings:

  - The primary key for the `Deals` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `SKUImages` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `SKUs` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "Deals" DROP CONSTRAINT "Deals_skuId_fkey";

-- DropForeignKey
ALTER TABLE "Inventories" DROP CONSTRAINT "Inventories_skuId_fkey";

-- DropForeignKey
ALTER TABLE "SKUImages" DROP CONSTRAINT "SKUImages_skuId_fkey";

-- AlterTable
ALTER TABLE "Deals" DROP CONSTRAINT "Deals_pkey",
ALTER COLUMN "dealId" DROP DEFAULT,
ALTER COLUMN "dealId" SET DATA TYPE TEXT,
ALTER COLUMN "skuId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Deals_pkey" PRIMARY KEY ("dealId");
DROP SEQUENCE "Deals_dealId_seq";

-- AlterTable
ALTER TABLE "Inventories" ALTER COLUMN "skuId" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "SKUImages" DROP CONSTRAINT "SKUImages_pkey",
ALTER COLUMN "imageId" DROP DEFAULT,
ALTER COLUMN "imageId" SET DATA TYPE TEXT,
ALTER COLUMN "skuId" SET DATA TYPE TEXT,
ADD CONSTRAINT "SKUImages_pkey" PRIMARY KEY ("imageId");
DROP SEQUENCE "SKUImages_imageId_seq";

-- AlterTable
ALTER TABLE "SKUs" DROP CONSTRAINT "SKUs_pkey",
ALTER COLUMN "sku_id" DROP DEFAULT,
ALTER COLUMN "sku_id" SET DATA TYPE TEXT,
ADD CONSTRAINT "SKUs_pkey" PRIMARY KEY ("sku_id");
DROP SEQUENCE "SKUs_sku_id_seq";

-- AddForeignKey
ALTER TABLE "Inventories" ADD CONSTRAINT "Inventories_skuId_fkey" FOREIGN KEY ("skuId") REFERENCES "SKUs"("sku_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SKUImages" ADD CONSTRAINT "SKUImages_skuId_fkey" FOREIGN KEY ("skuId") REFERENCES "SKUs"("sku_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deals" ADD CONSTRAINT "Deals_skuId_fkey" FOREIGN KEY ("skuId") REFERENCES "SKUs"("sku_id") ON DELETE RESTRICT ON UPDATE CASCADE;
