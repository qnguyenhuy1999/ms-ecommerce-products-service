import { ProductsRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { IProduct, IResponseService } from "@models";

const getProducts = async (): Promise<IResponseService<IProduct[]>> => {
  const productRepository = ProductsRepository.getInstance();
  const products = await productRepository.findAll();

  return {
    status: EHttpStatusCode.OK,
    data: products,
    message: "",
  };
};

// const getProductDetail = async (req: Request): Promise<IResponseService<ICategory | null>> => {
//   const params = req.params;
//   const id = params?.id;

//   if (!id) {
//     return {
//       status: EHttpStatusCode.NotFound,
//       data: null,
//       message: ERROR_RESPONSE_MESSAGE.recordNotFound,
//     };
//   }

//   const categoryRepository = AppDataSource.getRepository(Categories);
//   const categoryWithSub = await categoryRepository
//     .createQueryBuilder("category")
//     .leftJoinAndSelect("category.subCategories", "subCategories")
//     .where("category.categoryId = :id", { id })
//     .getOne();

//   return {
//     status: EHttpStatusCode.OK,
//     data: categoryWithSub || null,
//     message: "",
//   };
// };

// const createProduct = async (req: Request): Promise<IResponseService<ICategory | null>> => {
//   const { categoryName, parentCategoryId } = req.body as ICategoryCreateRequest;

//   const categoryRepository = CategoriesRepository.getInstance();

//   const existingCategory = await categoryRepository.findByCondition({ categoryName });
//   if (existingCategory && existingCategory.length > 0) {
//     return {
//       status: EHttpStatusCode.BadRequest,
//       data: null,
//       message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
//     };
//   }

//   const category = await categoryRepository.create({
//     categoryName,
//     parentCategoryId,
//   });

//   return {
//     status: EHttpStatusCode.OK,
//     data: category,
//     message: "",
//   };
// };

// const deleteProduct = async (req: Request): Promise<IResponseService<null>> => {
//   const params = req.params;
//   const id = params?.id;

//   if (!id) {
//     return {
//       status: EHttpStatusCode.NotFound,
//       data: null,
//       message: ERROR_RESPONSE_MESSAGE.recordNotFound,
//     };
//   }

//   const categoryRepository = CategoriesRepository.getInstance();
//   const result = await categoryRepository.delete({ categoryId: id });

//   if (!result) {
//     return {
//       status: EHttpStatusCode.NotFound,
//       data: null,
//       message: ERROR_RESPONSE_MESSAGE.recordNotFound,
//     };
//   }

//   return {
//     status: EHttpStatusCode.NoContent,
//     data: null,
//     message: "",
//   };
// };

export { getProducts };
