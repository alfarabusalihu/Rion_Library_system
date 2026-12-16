import express from "express";
import { getBooks, getBookById } from "../controllers/bookController.js";
import { validate } from "../middleware/validateRequest.js";
import { getBooksSchema, getBookByIdSchema } from "../validators/bookValidators.js";

const router = express.Router();

// Get all books with search and filters - with validation
router.get("/", validate(getBooksSchema), getBooks);

// Get a single book by ID - with validation
router.get("/:id", validate(getBookByIdSchema), getBookById);

export default router;