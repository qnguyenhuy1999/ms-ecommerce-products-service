import express, { Request, Response } from "express";

import { CATEGORY_URL } from "@constants/routes";
import { categoryController } from "@controllers";
import { ICategory, IResponseService } from "@models";

const router = express.Router();

router.get(CATEGORY_URL.CATEGORY, (req: Request, res: Response<IResponseService<ICategory[]>>) => {
  categoryController.getCategories(req, res);
});
