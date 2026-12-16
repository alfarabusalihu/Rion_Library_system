import express from "express";
import { createBook, updateBook, deleteBook } from "../controllers/adminBookController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";
import { validate } from "../middleware/validateRequest.js";
import { createBookSchema, updateBookSchema, deleteBookSchema } from "../validators/bookValidators.js";

const router = express.Router();

// All routes below require admin authentication
router.use(protect, isAdmin);

// Create a new book - with validation
router.post("/", validate(createBookSchema), createBook);

// Update an existing book - with validation
router.put("/:id", validate(updateBookSchema), updateBook);

// Delete a book - with validation
router.delete("/:id", validate(deleteBookSchema), deleteBook);

export default router;