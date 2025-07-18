import { Request } from "express";

import { ERROR_RESPONSE_MESSAGE, SUCCESS_RESPONSE_MESSAGE, inventorySafeFields } from "@constants";
import { inventoriesRepository } from "@db-action";
import { EHttpStatusCode } from "@enums";
import { IInventory, IResponseService } from "@models";

const getInventories = async (): Promise<IResponseService<IInventory[]>> => {
  const inventories = await inventoriesRepository.getMany();
  return {
    status: EHttpStatusCode.OK,
    data: inventories,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const getInventoryDetail = async (req: Request): Promise<IResponseService<IInventory | null>> => {
  const id = req.params?.id;

  const inventory = await inventoriesRepository.getOne({ where: { inventoryId: id }, select: inventorySafeFields });
  return {
    status: EHttpStatusCode.OK,
    data: inventory,
    message: SUCCESS_RESPONSE_MESSAGE.dataFetchSuccess,
  };
};

const createInventory = async (req: Request): Promise<IResponseService<IInventory | null>> => {
  const { skuId, quantity, reserved } = req.body;

  const inventory = await inventoriesRepository.create({
    data: {
      skuId,
      quantity,
      reserved,
    },
  });

  return {
    status: EHttpStatusCode.Created,
    data: inventory,
    message: "Inventory created successfully",
  };
};

const updateInventory = async (req: Request): Promise<IResponseService<IInventory | null>> => {
  const { inventoryId, skuId, quantity, reserved } = req.body;

  const inventory = await inventoriesRepository.update({
    where: {
      inventoryId,
    },
    data: {
      skuId,
      quantity,
      reserved,
    },
  });

  return {
    status: EHttpStatusCode.OK,
    data: inventory,
    message: SUCCESS_RESPONSE_MESSAGE.updateSuccess,
  };
};

const deleteInventory = async (req: Request): Promise<IResponseService<null>> => {
  const id = req.params?.id;

  const deleted = await inventoriesRepository.delete({ where: { inventoryId: id } });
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

export { createInventory, deleteInventory, getInventories, getInventoryDetail, updateInventory };
