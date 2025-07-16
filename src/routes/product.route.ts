import express, { Request, Response } from "express";
import multer from "multer";

import { PRODUCT_URL } from "@constants";
import { productController } from "@controllers";
import { validateRequest } from "@middlewares";
import { IProduct, IResponseService } from "@models";
import { storage } from "@plugins";
import { createProductSchema, createSKUSchema } from "@validations";

const upload = multer({ storage: storage });
const router = express.Router();

router.get(PRODUCT_URL.PRODUCT, (req: Request, res: Response<IResponseService<IProduct[]>>) => {
  productController.getProducts(req, res);
});

router.delete(PRODUCT_URL.DELETE_PRODUCT, (req: Request, res: Response<IResponseService<null>>) => {
  productController.deleteProduct(req, res);
});

router.post(
  PRODUCT_URL.PRODUCT,
  validateRequest(createProductSchema),
  validateRequest(createSKUSchema),
  upload.single("image"),
  (req: Request, res: Response<IResponseService<IProduct | null>>) => {
    productController.createProduct(req, res);
  }
);

router.get(PRODUCT_URL.PRODUCT_DETAIL, (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  productController.getProductDetail(req, res);
});

export default router;
