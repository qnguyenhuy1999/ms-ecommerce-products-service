import express, { Request, Response } from "express";

import { PRODUCT_URL } from "@constants";
import { productController } from "@controllers";
import { validateRequest } from "@middlewares";
import { IProduct, IResponseService } from "@models";
import { createProductSchema, productDetailSchema, updateProductSchema } from "@validations";

const router = express.Router();

router.get(PRODUCT_URL.PRODUCT, (req: Request, res: Response<IResponseService<IProduct[]>>) => {
  productController.getProducts(req, res);
});

router.delete(PRODUCT_URL.DELETE_PRODUCT, validateRequest(productDetailSchema), (req: Request, res: Response<IResponseService<null>>) => {
  productController.deleteProduct(req, res);
});

router.post(PRODUCT_URL.PRODUCT, validateRequest(createProductSchema), (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  productController.createProduct(req, res);
});

router.put(PRODUCT_URL.PRODUCT_DETAIL, validateRequest(updateProductSchema), (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  productController.updateProduct(req, res);
});

router.get(PRODUCT_URL.PRODUCT_DETAIL, validateRequest(productDetailSchema), (req: Request, res: Response<IResponseService<IProduct | null>>) => {
  productController.getProductDetail(req, res);
});

export default router;
