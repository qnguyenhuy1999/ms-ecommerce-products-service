import { Request, Response } from "express";

import { ICategory, IResponseService } from "@models";
import { categoryService } from "@services";

const getCategories = async (req: Request, res: Response<IResponseService<ICategory[]>>) => {
  const data = await categoryService.getCategories();

  res.status(data.status).json(data);
};

const getCategoryDetail = async (req: Request, res: Response<IResponseService<ICategory | null>>) => {
  const data = await categoryService.getCategoryDetail(req);

  res.status(data.status).json(data);
};

const createCategory = async (req: Request, res: Response<IResponseService<ICategory | null>>) => {
  const data = await categoryService.createCategory(req);

  res.status(data.status).json(data);
};

const updateCategory = async (req: Request, res: Response<IResponseService<ICategory | null>>) => {
  const data = await categoryService.updateCategory(req);

  res.status(data.status).json(data);
};

const deleteCategory = async (req: Request, res: Response<IResponseService<null>>) => {
  const data = await categoryService.deleteCategory(req);

  res.status(data.status).json(data);
};

export { createCategory, deleteCategory, getCategories, getCategoryDetail, updateCategory };
