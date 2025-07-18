import z from "zod";

import { ERROR_RESPONSE_MESSAGE } from "@constants";

const createDealSchema = z.object({
  body: z.object({
    skuId: z.string().nonempty(),
    title: z.string().nonempty(),
    type: z.string().nonempty(),
    value: z.number().int().min(0),
    description: z.string().nonempty(),
    isActive: z.boolean().optional(),
  }),
});

const updateDealSchema = z.object({
  body: z.object({
    dealId: z.string().nonempty(),
    skuId: z.string().nonempty(),
    title: z.string().nonempty(),
    type: z.string().nonempty(),
    value: z.number().int().min(0),
    description: z.string().nonempty(),
    isActive: z.boolean().optional(),
  }),
});

const dealDetailSchema = z.object({
  params: z.object({
    id: z.string().nonempty(ERROR_RESPONSE_MESSAGE.recordNotFound),
  }),
});

export { createDealSchema, dealDetailSchema, updateDealSchema };
