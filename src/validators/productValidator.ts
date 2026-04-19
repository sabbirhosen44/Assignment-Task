import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product name is required and must be a non-empty string"),
  description: z
    .string()
    .trim()
    .min(1, "Product description is required and must be a non-empty string"),
  price: z
    .number()
    .min(0, "Product price is required and must be a non-negative number"),
  discount: z
    .number()
    .min(0, "Discount must be a number between 0 and 100")
    .max(100, "Discount must be a number between 0 and 100"),
  image: z
    .string()
    .trim()
    .min(1, "Product image URL is required")
    .url("Product image must be a valid URL"),
  status: z.enum(["Stock Out", "In Stock"], {
    errorMap: () => ({
      message: "Status must be either 'Stock Out' or 'In Stock'",
    }),
  }),
  categoryId: z
    .string()
    .min(1, "Valid category ID is required")
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId format"),
});

export const updateProductSchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Product description must be a non-empty string")
    .optional(),
  discount: z
    .number()
    .min(0, "Discount must be a number between 0 and 100")
    .max(100, "Discount must be a number between 0 and 100")
    .optional(),
  status: z
    .enum(["Stock Out", "In Stock"], {
      errorMap: () => ({
        message: "Status must be either 'Stock Out' or 'In Stock'",
      }),
    })
    .optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
