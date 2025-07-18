import { z } from "zod";

import { ERROR_RESPONSE_MESSAGE } from "@constants";

const createSKUSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    price: z.number().min(0),
    inventory_qty: z.number().int().min(0),
    primaryIndex: z.number().int().min(0),
    images: z.instanceof(File).array().optional(),
  }),
});

const updateSKUSchema = z.object({
  body: z.object({
    skuId: z.string().nonempty(),
    name: z.string().min(2).max(100),
    price: z.number().min(0),
    inventory_qty: z.number().int().min(0),
    primaryIndex: z.number().int().min(0),
    images: z.instanceof(File).array().optional(),
  }),
});

const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    description: z.string().min(10).max(500).optional(),
    categoryId: z.string().nonempty(),
    image: z.instanceof(File).optional(),
  }),
});

const updateProductSchema = z.object({
  body: z.object({
    productId: z.string().nonempty(),
    name: z.string().min(2).max(100),
    description: z.string().min(10).max(500).optional(),
    categoryId: z.string().nonempty(),
    image: z.instanceof(File).optional(),
  }),
});

const productDetailSchema = z.object({
  params: z.object({
    id: z.string().nonempty(ERROR_RESPONSE_MESSAGE.recordNotFound),
  }),
});

const skuDetailSchema = z.object({
  params: z.object({
    id: z.string().nonempty(ERROR_RESPONSE_MESSAGE.recordNotFound),
  }),
});

export { createProductSchema, createSKUSchema, productDetailSchema, skuDetailSchema, updateProductSchema, updateSKUSchema };
