import { Request } from "express";

import { ERROR_RESPONSE_MESSAGE, SUCCESS_RESPONSE_MESSAGE } from "@constants";
import { productSafeFields } from "@constants/products";
import { productsRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { IProduct, IResponseService } from "@models";

const getProducts = async (): Promise<IResponseService<IProduct[]>> => {
  const products = await productsRepository.getMany();
  return {
    status: EHttpStatusCode.OK,
    data: products,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const getProductDetail = async (req: Request): Promise<IResponseService<IProduct | null>> => {
  const id = req.params?.id;
  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const product = await productsRepository.getOne({ where: { productId: id }, select: productSafeFields });
  return {
    status: EHttpStatusCode.OK,
    data: product,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const createProduct = async (req: Request): Promise<IResponseService<IProduct | null>> => {
  const { name, description, categoryId } = req.body;

  const existing = await productsRepository.getOne({ where: { name } });
  if (existing) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  const product = await productsRepository.create({
    data: {
      name,
      description,
      categoryId,
    },
  });

  return {
    status: EHttpStatusCode.Created,
    data: product,
    message: "Product created successfully",
  };
};

const updateProduct = async (req: Request): Promise<IResponseService<IProduct | null>> => {
  const { productId, name, description, categoryId } = req.body;

  const existing = await productsRepository.getOne({ where: { name, NOT: { productId } } });
  if (existing) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  const product = await productsRepository.update({
    where: {
      productId,
    },
    data: {
      name,
      description,
      categoryId,
    },
  });

  return {
    status: EHttpStatusCode.OK,
    data: product,
    message: SUCCESS_RESPONSE_MESSAGE.updateSuccess,
  };
};

const deleteProduct = async (req: Request): Promise<IResponseService<null>> => {
  const id = req.params?.id;
  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const deleted = await productsRepository.delete({ where: { productId: id } });
  if (!deleted) {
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

export { createProduct, deleteProduct, updateProduct, getProductDetail, getProducts };
