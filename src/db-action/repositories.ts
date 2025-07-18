import { prisma, prismaService } from "./base-action";

const categoriesRepository = prismaService(prisma.categories);
const productsRepository = prismaService(prisma.products);
const skusRepository = prismaService(prisma.sKUs);
const skuImagesRepository = prismaService(prisma.sKUImages);
const dealsRepository = prismaService(prisma.deals);
const inventoriesRepository = prismaService(prisma.inventories);

export { categoriesRepository, productsRepository, skusRepository, skuImagesRepository, dealsRepository, inventoriesRepository };
