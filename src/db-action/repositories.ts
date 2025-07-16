import { BaseRepositoryAction } from "@db-action";
import { Categories, Deals, Products, SKUImages, SKUs } from "@entities";

class CategoriesRepository extends BaseRepositoryAction<Categories> {
  private static instance: CategoriesRepository;

  private constructor() {
    super(Categories);
  }

  static getInstance(): CategoriesRepository {
    if (!CategoriesRepository.instance) {
      CategoriesRepository.instance = new CategoriesRepository();
    }
    return CategoriesRepository.instance;
  }
}

class ProductsRepository extends BaseRepositoryAction<Products> {
  private static instance: ProductsRepository;

  private constructor() {
    super(Products);
  }

  static getInstance(): ProductsRepository {
    if (!ProductsRepository.instance) {
      ProductsRepository.instance = new ProductsRepository();
    }
    return ProductsRepository.instance;
  }
}

class SKUsRepository extends BaseRepositoryAction<SKUs> {
  private static instance: SKUsRepository;

  private constructor() {
    super(SKUs);
  }

  static getInstance(): SKUsRepository {
    if (!SKUsRepository.instance) {
      SKUsRepository.instance = new SKUsRepository();
    }
    return SKUsRepository.instance;
  }
}

class SKUImagesRepository extends BaseRepositoryAction<SKUImages> {
  private static instance: SKUImagesRepository;

  private constructor() {
    super(SKUImages);
  }

  static getInstance(): SKUImagesRepository {
    if (!SKUImagesRepository.instance) {
      SKUImagesRepository.instance = new SKUImagesRepository();
    }
    return SKUImagesRepository.instance;
  }
}

class DealsRepository extends BaseRepositoryAction<Deals> {
  private static instance: DealsRepository;

  private constructor() {
    super(Deals);
  }

  static getInstance(): DealsRepository {
    if (!DealsRepository.instance) {
      DealsRepository.instance = new DealsRepository();
    }
    return DealsRepository.instance;
  }
}

export { CategoriesRepository, DealsRepository, ProductsRepository, SKUImagesRepository, SKUsRepository };
