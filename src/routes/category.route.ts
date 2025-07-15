import express, { Request, Response } from "express";

import { CATEGORY_URL } from "@constants/routes";
import { categoryController } from "@controllers";
import { validateRequest } from "@middlewares";
import { ICategory, IResponseService } from "@models";
import { createCategorySchema } from "@validations/category";

const router = express.Router();

router.get(CATEGORY_URL.CATEGORY, (req: Request, res: Response<IResponseService<ICategory[]>>) => {
  categoryController.getCategories(req, res);
});

router.delete(CATEGORY_URL.DELETE_CATEGORY, (req: Request, res: Response<IResponseService<null>>) => {
  categoryController.deleteCategory(req, res);
});

router.post(CATEGORY_URL.CATEGORY, validateRequest(createCategorySchema), (req: Request, res: Response<IResponseService<ICategory | null>>) => {
  categoryController.createCategory(req, res);
});

router.get(CATEGORY_URL.CATEGORY_DETAIL, (req: Request, res: Response<IResponseService<ICategory | null>>) => {
  categoryController.getCategoryDetail(req, res);
});

export default router;
