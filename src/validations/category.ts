import { z } from "zod";

import { ERROR_RESPONSE_MESSAGE } from "@constants";

const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    parentCategoryId: z.string().uuid().optional(),
  }),
});

const updateCategorySchema = z.object({
  body: z.object({
    categoryId: z.string().nonempty(),
    name: z.string().min(2).max(100),
    parentCategoryId: z.string().uuid().optional(),
  }),
});

const categoryDetailSchema = z.object({
  params: z.object({
    id: z.string().nonempty(ERROR_RESPONSE_MESSAGE.recordNotFound),
  }),
});

export { categoryDetailSchema, createCategorySchema, updateCategorySchema };
