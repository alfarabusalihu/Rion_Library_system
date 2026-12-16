import express from "express";
import {
  getBooks,
  getBookById,
} from "../controllers/bookController.js";

const router = express.Router();

// Get all books and earch filters
router.get("/", getBooks);

// Get a single book by ID
router.get("/:id", getBookById);

export default router;