import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Step 1: Create Categories
  const electronics = await prisma.categories.upsert({
    where: { name: "Electronics" },
    update: {},
    create: {
      name: "Electronics",
    },
  });

  const phones = await prisma.categories.upsert({
    where: { name: "Phones" },
    update: {},
    create: {
      name: "Phones",
      parentCategoryId: electronics.categoryId,
    },
  });

  const fashion = await prisma.categories.upsert({
    where: { name: "Fashion" },
    update: {},
    create: {
      name: "Fashion",
    },
  });

  // Step 2: Create Products
  const iphone = await prisma.products.upsert({
    where: { name: "iPhone 14" },
    update: {},
    create: {
      name: "iPhone 14",
      description: "Latest Apple iPhone with A15 Bionic chip",
      categoryId: phones.categoryId,
    },
  });

  const tshirt = await prisma.products.upsert({
    where: { name: "Basic T-Shirt" },
    update: {},
    create: {
      name: "Basic T-Shirt",
      description: "100% cotton crew neck t-shirt",
      categoryId: fashion.categoryId,
    },
  });

  // Step 3: Create SKUs
  const iphoneSKU = await prisma.sKUs.create({
    data: {
      skuCode: "IPH14-BLK-128",
      name: "iPhone 14 - Black - 128GB",
      price: 999.99,
      productId: iphone.productId,
    },
  });

  const tshirtSKU = await prisma.sKUs.create({
    data: {
      skuCode: "TSHIRT-WHT-M",
      name: "White T-Shirt - Medium",
      price: 19.99,
      productId: tshirt.productId,
    },
  });

  // Step 4: Create Inventory
  await prisma.inventories.createMany({
    data: [
      {
        skuId: iphoneSKU.skuId,
        quantity: 50,
        reserved: 5,
      },
      {
        skuId: tshirtSKU.skuId,
        quantity: 100,
        reserved: 10,
      },
    ],
  });

  // Step 5: Add SKU Images
  await prisma.sKUImages.createMany({
    data: [
      {
        skuId: iphoneSKU.skuId,
        imageUrl: "https://example.com/images/iphone14-black-front.jpg",
        isPrimary: true,
      },
      {
        skuId: tshirtSKU.skuId,
        imageUrl: "https://example.com/images/tshirt-white-front.jpg",
        isPrimary: true,
      },
    ],
  });

  // Step 6: Add Deals
  await prisma.deals.createMany({
    data: [
      {
        skuId: iphoneSKU.skuId,
        title: "Summer Discount",
        type: "percentage",
        value: 100.0,
        description: "Save $100 on iPhone 14",
        isActive: true,
      },
      {
        skuId: tshirtSKU.skuId,
        title: "Limited Time Deal",
        type: "flat",
        value: 5.0,
        description: "Get $5 off this T-shirt",
        isActive: true,
      },
    ],
  });

  console.log("✅ Seeded products, categories, SKUs, inventory, images, and deals.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    prisma.$disconnect();
    process.exit(1);
  });
