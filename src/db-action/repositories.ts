import { BaseRepositoryAction } from "@db-action";
import { Categories } from "@entities";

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

export { CategoriesRepository };
