import mongoose from "mongoose";
import Book from "../models/Book.js";

export const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      description,
      category,
      formats,
    } = req.body;

    if (
      !title ||
      !author ||
      !description ||
      !category ||
      !formats
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required book details",
      });
    }

    // Check if book already exists
    const existingBook = await Book.findOne({
      title: title.trim(),
      author: author.trim(),
    });

    if (existingBook) {
      return res.status(409).json({
        success: false,
        message: "This book already exists",
      });
    }

    const book = await Book.create({
      title,
      author,
      description,
      category,
      formats,
    });

    return res.status(201).json({
      success: true,
      message: "Book created successfully",
      book,
    });
  } catch (error) {
    console.error("Create book error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create book",
    });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const {
      title,
      author,
      description,
      category,
      formats,
    } = req.body;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check whether another book already uses this title and author
    if (title || author) {
      const updatedTitle = title?.trim() || book.title;
      const updatedAuthor = author?.trim() || book.author;

      const existingBook = await Book.findOne({
        _id: { $ne: id },
        title: updatedTitle,
        author: updatedAuthor,
      });

      if (existingBook) {
        return res.status(409).json({
          success: false,
          message: "Another book with this title and author already exists",
        });
      }
    }

    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (description !== undefined) book.description = description;
    if (category !== undefined) book.category = category;
    if (formats !== undefined) book.formats = formats;

    await book.save();

    return res.status(200).json({
      success: true,
      message: "Book updated successfully",
      book,
    });
  } catch (error) {
    console.error("Update book error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update book",
    });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    await Book.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.error("Delete book error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete book",
    });
  }
};