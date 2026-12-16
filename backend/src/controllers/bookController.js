
import mongoose from "mongoose";
import Book from "../models/Book.js";

// Escape special characters before using user input in a regex
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getBooks = async (req, res) => {
  try {
    const {
      search,
      category,
      format,
      available,
      page = 1,
      limit = 10,
    } = req.query;

    // Build the database query
    const filter = {};

    // Search title, author and description
    if (search && search.trim()) {
      const searchRegex = new RegExp(
        escapeRegex(search.trim()),
        "i"
      );

      filter.$or = [
        { title: searchRegex },
        { author: searchRegex },
        { description: searchRegex },
      ];
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by format and availability
    if (format && available === "true") {
      filter.formats = {
        $elemMatch: {
          format,
          $or: [
            { availableCopies: { $gt: 0 } },
            { format: "E-Book" },
          ],
        },
      };
    } else if (format) {
      filter["formats.format"] = format;
    } else if (available === "true") {
      filter.formats = {
        $elemMatch: {
          $or: [
            { availableCopies: { $gt: 0 } },
            { format: "E-Book" },
          ],
        },
      };
    } else if (available === "false") {
      filter.formats = {
        $not: {
          $elemMatch: {
            $or: [
              { availableCopies: { $gt: 0 } },
              { format: "E-Book" },
            ],
          },
        },
      };
    }

    // Pagination
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(
      50,
      Math.max(1, parseInt(limit, 10) || 10)
    );

    const skip = (currentPage - 1) * pageSize;

    // Retrieve books and total matching count
    const [books, totalBooks] = await Promise.all([
      Book.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageSize),

      Book.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      books,
      pagination: {
        totalBooks,
        currentPage,
        totalPages: Math.ceil(totalBooks / pageSize),
        pageSize,
      },
    });
  } catch (error) {
    console.error("Get books error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve books",
    });
  }
};


export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    // Find book by ID
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    console.error("Get book details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve book details",
    });
  }
};


