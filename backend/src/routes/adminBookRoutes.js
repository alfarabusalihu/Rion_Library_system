import express from "express";

import { createBook, updateBook, deleteBook } from "../controllers/adminBookController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// All routes below require admin authentication
router.use(protect, isAdmin);

// Create a new book
router.post("/", createBook);

// Update an existing book
router.put("/:id", updateBook);

// Delete a book
router.delete("/:id", deleteBook);

export default router;