import { Request, Response } from "express";

import { ICategory, IResponseService } from "@models";
import { categoryService } from "@services";

const getCategories = async (req: Request, res: Response<IResponseService<ICategory[]>>) => {
  const data = await categoryService.getCategories();

  res.status(data.status).json(data);
};

export { getCategories };
