import { z } from "zod";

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

export { createCategorySchema, updateCategorySchema };
