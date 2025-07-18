import { Request, Response } from "express";

import { IDeal, IResponseService } from "@models";
import { dealService } from "@services";

const getDeals = async (req: Request, res: Response<IResponseService<IDeal[]>>) => {
  const data = await dealService.getDeals();

  res.status(data.status).json(data);
};

const getDealDetail = async (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  const data = await dealService.getDealDetail(req);
  res.status(data.status).json(data);
};

const createDeal = async (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  const data = await dealService.createDeal(req);
  res.status(data.status).json(data);
};

const updateDeal = async (req: Request, res: Response<IResponseService<IDeal | null>>) => {
  const data = await dealService.updateDeal(req);
  res.status(data.status).json(data);
};

const deleteDeal = async (req: Request, res: Response<IResponseService<null>>) => {
  const data = await dealService.deleteDeal(req);
  res.status(data.status).json(data);
};

export { createDeal, deleteDeal, getDealDetail, getDeals, updateDeal };
