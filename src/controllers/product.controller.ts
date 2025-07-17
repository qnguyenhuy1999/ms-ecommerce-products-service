import { Request, Response } from "express";

import { IProduct, IResponseService } from "@models";
import { productService } from "@services";

const getProducts = async (req: Request, res: Response<IResponseService<IProduct[]>>) => {
  const data = await productService.getProducts();

  res.status(data.status).json(data);
};

const getProductDetail = async (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  const data = await productService.getProductDetail(req);
  res.status(data.status).json(data);
};

const createProduct = async (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  const data = await productService.createProduct(req);
  res.status(data.status).json(data);
};

const updateProduct = async (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  const data = await productService.updateProduct(req);
  res.status(data.status).json(data);
};

const deleteProduct = async (req: Request, res: Response<IResponseService<null>>) => {
  const data = await productService.deleteProduct(req);
  res.status(data.status).json(data);
};

export { createProduct, deleteProduct, getProductDetail, getProducts, updateProduct };
