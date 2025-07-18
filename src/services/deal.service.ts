import { Request } from "express";

import { ERROR_RESPONSE_MESSAGE, SUCCESS_RESPONSE_MESSAGE, dealSafeFields } from "@constants";
import { dealsRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { IDeal, IResponseService } from "@models";

const getDeals = async (): Promise<IResponseService<IDeal[]>> => {
  const deals = await dealsRepository.getMany();
  return {
    status: EHttpStatusCode.OK,
    data: deals,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const getDealDetail = async (req: Request): Promise<IResponseService<IDeal | null>> => {
  const id = req.params?.id;

  const deal = await dealsRepository.getOne({ where: { dealId: id }, select: dealSafeFields });
  return {
    status: EHttpStatusCode.OK,
    data: deal,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const createDeal = async (req: Request): Promise<IResponseService<IDeal | null>> => {
  const { skuId, title, type, value, description, isActive } = req.body;

  const deal = await dealsRepository.create({
    data: {
      skuId,
      title,
      type,
      value,
      description,
      isActive,
    },
  });

  return {
    status: EHttpStatusCode.Created,
    data: deal,
    message: "Deal created successfully",
  };
};

const updateDeal = async (req: Request): Promise<IResponseService<IDeal | null>> => {
  const { dealId, skuId, title, type, value, description, isActive } = req.body;

  const deal = await dealsRepository.update({
    where: {
      dealId,
    },
    data: {
      skuId,
      title,
      type,
      value,
      description,
      isActive,
    },
  });

  return {
    status: EHttpStatusCode.OK,
    data: deal,
    message: SUCCESS_RESPONSE_MESSAGE.updateSuccess,
  };
};

const deleteDeal = async (req: Request): Promise<IResponseService<null>> => {
  const id = req.params?.id;

  const deleted = await dealsRepository.delete({ where: { dealId: id } });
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

export { createDeal, deleteDeal, getDealDetail, getDeals, updateDeal };
