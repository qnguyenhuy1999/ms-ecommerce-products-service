import { Request } from "express";

import { ERROR_RESPONSE_MESSAGE, SUCCESS_RESPONSE_MESSAGE, categorySafeFields } from "@constants";
import { categoriesRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { ICategory, ICategoryCreateRequest, ICategoryUpdateRequest, IResponseService } from "@models";

const getCategories = async (): Promise<IResponseService<ICategory[]>> => {
  const categories = await categoriesRepository.getMany({
    select: categorySafeFields,
  });

  return {
    status: EHttpStatusCode.OK,
    data: categories,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const getCategoryDetail = async (req: Request): Promise<IResponseService<ICategory | null>> => {
  const params = req.params;
  const id = params?.id;

  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const categoryWithSub = await categoriesRepository.getOne({
    where: { categoryId: id },
    select: categorySafeFields,
  });

  return {
    status: EHttpStatusCode.OK,
    data: categoryWithSub || null,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const createCategory = async (req: Request): Promise<IResponseService<ICategory | null>> => {
  const { name, parentCategoryId } = req.body as ICategoryCreateRequest;

  const existingCategory = await categoriesRepository.getOne({ where: { name } });
  if (existingCategory) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  const category = await categoriesRepository.create({
    data: {
      name,
      parentCategoryId,
    },
  });

  return {
    status: EHttpStatusCode.OK,
    data: category,
    message: SUCCESS_RESPONSE_MESSAGE.createSuccess,
  };
};

const updateCategory = async (req: Request): Promise<IResponseService<ICategory | null>> => {
  const { categoryId, name, parentCategoryId } = req.body as ICategoryUpdateRequest;

  const existingCategory = await categoriesRepository.getOne({
    where: {
      name,
      NOT: {
        categoryId,
      },
    },
  });
  if (existingCategory) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  const category = await categoriesRepository.update({
    where: {
      categoryId,
    },
    data: {
      name,
      parentCategoryId,
    },
  });

  return {
    status: EHttpStatusCode.OK,
    data: category,
    message: SUCCESS_RESPONSE_MESSAGE.updateSuccess,
  };
};

const deleteCategory = async (req: Request): Promise<IResponseService<null>> => {
  const params = req.params;
  const id = params?.id;

  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const result = await categoriesRepository.delete({ where: { categoryId: id } });

  if (!result) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  return {
    status: EHttpStatusCode.NoContent,
    data: null,
    message: SUCCESS_RESPONSE_MESSAGE.deleteSuccess,
  };
};

export { createCategory, deleteCategory, getCategories, getCategoryDetail, updateCategory };
