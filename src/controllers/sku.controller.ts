import { Request, Response } from "express";

import { IResponseService, ISKU } from "@models";
import { SKUService } from "@services";

const getSKUs = async (req: Request, res: Response<IResponseService<ISKU[]>>) => {
  const data = await SKUService.getSKUs();

  res.status(data.status).json(data);
};

const getSKUDetail = async (req: Request, res: Response<IResponseService<ISKU | null>>) => {
  const data = await SKUService.getSKUDetail(req);
  res.status(data.status).json(data);
};

const createSKU = async (req: Request, res: Response<IResponseService<ISKU | null>>) => {
  const data = await SKUService.createSKU(req);
  res.status(data.status).json(data);
};

const updateSKU = async (req: Request, res: Response<IResponseService<ISKU | null>>) => {
  const data = await SKUService.updateSKU(req);
  res.status(data.status).json(data);
};

const deleteSKU = async (req: Request, res: Response<IResponseService<null>>) => {
  const data = await SKUService.deleteSKU(req);
  res.status(data.status).json(data);
};

export { createSKU, deleteSKU, getSKUDetail, getSKUs, updateSKU };
