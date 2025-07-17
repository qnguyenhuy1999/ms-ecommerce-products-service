import { Request } from "express";

import { ERROR_RESPONSE_MESSAGE, SUCCESS_RESPONSE_MESSAGE } from "@constants";
import { skusRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { IResponseService, ISKU } from "@models";

const getSKUs = async (): Promise<IResponseService<ISKU[]>> => {
  const skus = await skusRepository.getMany();
  return {
    status: EHttpStatusCode.OK,
    data: skus,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const getSKUDetail = async (req: Request): Promise<IResponseService<ISKU | null>> => {
  const id = req.params?.id;
  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const sku = await skusRepository.getOne({ where: { skuId: id } });
  return {
    status: EHttpStatusCode.OK,
    data: sku,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const createSKU = async (req: Request): Promise<IResponseService<ISKU | null>> => {
  const { name, skuCode, price, productId } = req.body;

  const existing = await skusRepository.getOne({ where: { name } });
  if (existing) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  // TODO: Upload image to cloudinary

  const sku = await skusRepository.create({
    data: {
      name,
      skuCode,
      price,
      productId,
    },
  });

  return {
    status: EHttpStatusCode.Created,
    data: sku,
    message: "SKU created successfully",
  };
};

const updateSKU = async (req: Request): Promise<IResponseService<ISKU | null>> => {
  const { skuId, name, skuCode, price, productId } = req.body;

  const existing = await skusRepository.getOne({ where: { name, NOT: { skuId } } });
  if (existing) {
    return {
      status: EHttpStatusCode.BadRequest,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.duplicateRecord,
    };
  }

  const sku = await skusRepository.update({
    where: {
      skuId,
    },
    data: {
      name,
      skuCode,
      price,
      productId,
    },
  });

  return {
    status: EHttpStatusCode.Created,
    data: sku,
    message: SUCCESS_RESPONSE_MESSAGE.updateSuccess,
  };
};

const deleteSKU = async (req: Request): Promise<IResponseService<null>> => {
  const id = req.params?.id;
  if (!id) {
    return {
      status: EHttpStatusCode.NotFound,
      data: null,
      message: ERROR_RESPONSE_MESSAGE.recordNotFound,
    };
  }

  const deleted = await skusRepository.delete({ where: { skuId: id } });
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

export { createSKU, deleteSKU, getSKUDetail, getSKUs, updateSKU };
