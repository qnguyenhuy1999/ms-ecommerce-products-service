import { Request, Response } from "express";

import { IInventory, IResponseService } from "@models";
import { inventoryService } from "@services";

const getInventories = async (req: Request, res: Response<IResponseService<IInventory[]>>) => {
  const data = await inventoryService.getInventories();

  res.status(data.status).json(data);
};

const getInventoryDetail = async (req: Request, res: Response<IResponseService<IInventory | null>>) => {
  const data = await inventoryService.getInventoryDetail(req);
  res.status(data.status).json(data);
};

const createInventory = async (req: Request, res: Response<IResponseService<IInventory | null>>) => {
  const data = await inventoryService.createInventory(req);
  res.status(data.status).json(data);
};

const updateInventory = async (req: Request, res: Response<IResponseService<IInventory | null>>) => {
  const data = await inventoryService.updateInventory(req);
  res.status(data.status).json(data);
};

const deleteInventory = async (req: Request, res: Response<IResponseService<null>>) => {
  const data = await inventoryService.deleteInventory(req);
  res.status(data.status).json(data);
};

export { createInventory, deleteInventory, getInventoryDetail, getInventories, updateInventory };
