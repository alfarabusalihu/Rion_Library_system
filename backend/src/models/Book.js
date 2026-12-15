
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    coverImageId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    category: {
      type: String,
      required: true,
      enum: ["Fiction", "Non-Fiction", "Academic", "Comics"],
    },

    formats: [
      {
        format: {
          type: String,
          required: true,
          enum: ["Hardcover", "Paperback", "E-Book"],
        },

        rentalFee: {
          type: Number,
          required: true,
          min: 0,
        },

        availableCopies: {
          type: Number,
          default: 0,
          min: 0,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
