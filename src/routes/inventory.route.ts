import express, { Request, Response } from "express";

import { INVENTORY_URL } from "@constants";
import { inventoryController } from "@controllers";
import { validateRequest } from "@middlewares";
import { IInventory, IResponseService } from "@models";
import { createInventorySchema, inventoryDetailSchema, updateInventorySchema } from "@validations";

const router = express.Router();

router.get(INVENTORY_URL.INVENTORY, (req: Request, res: Response<IResponseService<IInventory[]>>) => {
  inventoryController.getInventories(req, res);
});

router.delete(INVENTORY_URL.DELETE_INVENTORY, validateRequest(inventoryDetailSchema), (req: Request, res: Response<IResponseService<null>>) => {
  inventoryController.deleteInventory(req, res);
});

router.post(INVENTORY_URL.INVENTORY, validateRequest(createInventorySchema), (req: Request, res: Response<IResponseService<IInventory | null>>) => {
  inventoryController.createInventory(req, res);
});

router.put(
  INVENTORY_URL.INVENTORY_DETAIL,
  validateRequest(updateInventorySchema),
  (req: Request, res: Response<IResponseService<IInventory | null>>) => {
    inventoryController.updateInventory(req, res);
  }
);

router.get(
  INVENTORY_URL.INVENTORY_DETAIL,
  validateRequest(inventoryDetailSchema),
  (req: Request, res: Response<IResponseService<IInventory | null>>) => {
    inventoryController.getInventoryDetail(req, res);
  }
);

export default router;
