import { CategoriesRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { ICategory, IResponseService } from "@models";

const getCategories = async (): Promise<IResponseService<ICategory[]>> => {
  const categoryRepository = CategoriesRepository.getInstance();
  const categories = await categoryRepository.findAll();

  return {
    status: EHttpStatusCode.OK,
    data: categories,
    message: "",
  };
};

export { getCategories };
