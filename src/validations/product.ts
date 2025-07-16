import { z } from "zod";

const createSKUSchema = z.object({
  body: z.object({
    variant_name: z.string().min(2).max(100),
    price: z.number().min(0),
    inventory_qty: z.number().int().min(0),
    image: z.instanceof(File).optional(),
  }),
});

const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    description: z.string().min(10).max(500).optional(),
  }),
});

export { createProductSchema, createSKUSchema };
