import express, { Request, Response } from "express";
import multer from "multer";

import { SKU_URL } from "@constants";
import { skuController } from "@controllers";
import { validateRequest } from "@middlewares";
import { IResponseService, ISKU } from "@models";
import { storage } from "@plugins";
import { createSKUSchema, skuDetailSchema, updateSKUSchema } from "@validations";

const upload = multer({ storage: storage });
const router = express.Router();

router.get(SKU_URL.SKU, (req: Request, res: Response<IResponseService<ISKU[]>>) => {
  skuController.getSKUs(req, res);
});

router.delete(SKU_URL.DELETE_SKU, validateRequest(skuDetailSchema), (req: Request, res: Response<IResponseService<null>>) => {
  skuController.deleteSKU(req, res);
});

router.post(SKU_URL.SKU, validateRequest(createSKUSchema), upload.array("images"), (req: Request, res: Response<IResponseService<ISKU | null>>) => {
  skuController.createSKU(req, res);
});

router.put(
  SKU_URL.SKU_DETAIL,
  validateRequest(updateSKUSchema),
  upload.array("images"),
  (req: Request, res: Response<IResponseService<ISKU | null>>) => {
    skuController.updateSKU(req, res);
  }
);

router.get(SKU_URL.SKU_DETAIL, validateRequest(skuDetailSchema), (req: Request, res: Response<IResponseService<ISKU | null>>) => {
  skuController.getSKUDetail(req, res);
});

export default router;
