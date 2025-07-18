import express, { Request, Response } from "express";

import { DEAL_URL } from "@constants";
import { dealController } from "@controllers";
import { validateRequest } from "@middlewares";
import { IDeal, IResponseService } from "@models";
import { createDealSchema, dealDetailSchema, updateDealSchema } from "@validations";

const router = express.Router();

router.get(DEAL_URL.DEAL, (req: Request, res: Response<IResponseService<IDeal[]>>) => {
  dealController.getDeals(req, res);
});

router.delete(DEAL_URL.DELETE_DEAL, validateRequest(dealDetailSchema), (req: Request, res: Response<IResponseService<null>>) => {
  dealController.deleteDeal(req, res);
});

router.post(DEAL_URL.DEAL, validateRequest(createDealSchema), (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  dealController.createDeal(req, res);
});

router.put(DEAL_URL.DEAL_DETAIL, validateRequest(updateDealSchema), (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  dealController.updateDeal(req, res);
});

router.get(DEAL_URL.DEAL_DETAIL, validateRequest(dealDetailSchema), (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  dealController.getDealDetail(req, res);
});

export default router;
