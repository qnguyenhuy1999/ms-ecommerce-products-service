import z from "zod";

import { ERROR_RESPONSE_MESSAGE } from "@constants";

const createInventorySchema = z.object({
  body: z.object({
    skuId: z.string().nonempty(),
    quantity: z.number().int().min(0),
    reserved: z.number().int().min(0),
  }),
});

const updateInventorySchema = z.object({
  body: z.object({
    inventoryId: z.string().nonempty(),
    skuId: z.string().nonempty(),
    quantity: z.number().int().min(0),
    reserved: z.number().int().min(0),
  }),
});

const inventoryDetailSchema = z.object({
  params: z.object({
    id: z.string().nonempty(ERROR_RESPONSE_MESSAGE.recordNotFound),
  }),
});

export { createInventorySchema, inventoryDetailSchema, updateInventorySchema };
