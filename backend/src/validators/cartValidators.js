import { z } from "zod";
import mongoose from "mongoose";

// Custom Zod validator for MongoDB ObjectId
const objectIdSchema = z.string().refine(
  (val) => mongoose.Types.ObjectId.isValid(val),
  { message: "Invalid ObjectId format" }
);

// Add to cart validation
export const addToCartSchema = z.object({
  body: z.object({
    bookId: objectIdSchema,
    format: z.enum(["Hardcover", "Paperback", "E-Book"], {
      errorMap: () => ({ message: "Format must be Hardcover, Paperback, or E-Book" }),
    }),
    quantity: z
      .number({
        invalid_type_error: "Quantity must be a number",
      })
      .int("Quantity must be a whole number")
      .min(1, "Quantity must be at least 1")
      .max(10, "Cannot add more than 10 copies at once")
      .default(1),
  }),
});

// Update cart item validation
export const updateCartItemSchema = z.object({
  params: z.object({
    itemIndex: z
      .string()
      .transform(Number)
      .pipe(z.number().int().min(0, "Invalid item index")),
  }),
  body: z.object({
    quantity: z
      .number({
        required_error: "Quantity is required",
        invalid_type_error: "Quantity must be a number",
      })
      .int("Quantity must be a whole number")
      .min(1, "Quantity must be at least 1")
      .max(10, "Cannot have more than 10 copies"),
  }),
});

// Remove cart item validation
export const removeCartItemSchema = z.object({
  params: z.object({
    itemIndex: z
      .string()
      .transform(Number)
      .pipe(z.number().int().min(0, "Invalid item index")),
  }),
});

// Merge cart validation
export const mergeCartSchema = z.object({
  body: z.object({
    guestCart: z.object({
      items: z.array(
        z.object({
          bookId: objectIdSchema,
          format: z.enum(["Hardcover", "Paperback", "E-Book"]),
          quantity: z.number().int().min(1).max(10),
        })
      ),
    }),
  }),
});
