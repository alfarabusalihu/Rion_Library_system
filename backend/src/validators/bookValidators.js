import { z } from "zod";
import mongoose from "mongoose";

// Custom Zod validator for MongoDB ObjectId
const objectIdSchema = z.string().refine(
  (val) => mongoose.Types.ObjectId.isValid(val),
  { message: "Invalid ObjectId format" }
);

// Book format schema
const bookFormatSchema = z.object({
  format: z.enum(["Hardcover", "Paperback", "E-Book"], {
    errorMap: () => ({ message: "Format must be Hardcover, Paperback, or E-Book" }),
  }),
  rentalFee: z
    .number({
      required_error: "Rental fee is required",
      invalid_type_error: "Rental fee must be a number",
    })
    .min(0, "Rental fee cannot be negative")
    .max(1000, "Rental fee seems too high"),
  availableCopies: z
    .number({
      invalid_type_error: "Available copies must be a number",
    })
    .int("Available copies must be a whole number")
    .min(0, "Available copies cannot be negative")
    .optional()
    .default(0),
});

// Get books query validation
export const getBooksSchema = z.object({
  query: z.object({
    search: z.string().max(100).optional(),
    category: z.enum(["Fiction", "Non-Fiction", "Academic", "Comics"]).optional(),
    format: z.enum(["Hardcover", "Paperback", "E-Book"]).optional(),
    available: z
      .string()
      .transform((val) => val === "true")
      .optional(),
    page: z
      .string()
      .transform(Number)
      .pipe(z.number().int().min(1).default(1))
      .optional(),
    limit: z
      .string()
      .transform(Number)
      .pipe(z.number().int().min(1).max(100).default(10))
      .optional(),
  }),
});

// Get book by ID validation
export const getBookByIdSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

// Create book validation
export const createBookSchema = z.object({
  body: z.object({
    title: z
      .string({
        required_error: "Title is required",
        invalid_type_error: "Title must be a string",
      })
      .min(1, "Title cannot be empty")
      .max(200, "Title is too long")
      .trim(),

    author: z
      .string({
        required_error: "Author is required",
        invalid_type_error: "Author must be a string",
      })
      .min(1, "Author cannot be empty")
      .max(100, "Author name is too long")
      .trim(),

    description: z
      .string({
        required_error: "Description is required",
        invalid_type_error: "Description must be a string",
      })
      .min(10, "Description must be at least 10 characters")
      .max(2000, "Description is too long")
      .trim(),

    category: z.enum(["Fiction", "Non-Fiction", "Academic", "Comics"], {
      errorMap: () => ({ message: "Category must be Fiction, Non-Fiction, Academic, or Comics" }),
    }),

    formats: z
      .array(bookFormatSchema, {
        required_error: "At least one format is required",
        invalid_type_error: "Formats must be an array",
      })
      .min(1, "At least one format is required")
      .max(3, "Maximum 3 formats allowed"),
  }),
});

// Update book validation
export const updateBookSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z.object({
    title: z.string().min(1).max(200).trim().optional(),
    author: z.string().min(1).max(100).trim().optional(),
    description: z.string().min(10).max(2000).trim().optional(),
    category: z.enum(["Fiction", "Non-Fiction", "Academic", "Comics"]).optional(),
    formats: z.array(bookFormatSchema).min(1).max(3).optional(),
  }),
});

// Delete book validation
export const deleteBookSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});
