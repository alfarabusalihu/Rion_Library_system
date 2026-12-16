import Cart from "../models/Cart.js";
import Book from "../models/Book.js";
import mongoose from "mongoose";

export const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate("items.book");

  if (!cart) {
    try {
      cart = await Cart.create({ user: userId, items: [] });
      await cart.populate("items.book");
    } catch (error) {
      // Handle duplicate key error - cart was created by another request
      if (error.code === 11000) {
        cart = await Cart.findOne({ user: userId }).populate("items.book");
      } else {
        throw error;
      }
    }
  }

  return cart;
};

export const addItemToCart = async (userId, bookId, format, quantity = 1) => {
  const book = await Book.findById(bookId);
  if (!book) {
    throw new Error("Book not found");
  }

  const bookFormat = book.formats.find((f) => f.format === format);
  if (!bookFormat) {
    throw new Error("Book format not available");
  }

  let cart = await getOrCreateCart(userId);

  const existingItemIndex = cart.items.findIndex(
    (item) => item.book._id.toString() === bookId && item.format === format
  );

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    cart.items.push({ book: bookId, format, quantity });
  }

  await cart.save();
  await cart.populate("items.book");

  return cart;
};

export const updateCartItemQuantity = async (userId, itemIndex, quantity) => {
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new Error("Cart not found");
  }

  if (itemIndex < 0 || itemIndex >= cart.items.length) {
    throw new Error("Invalid item index");
  }

  cart.items[itemIndex].quantity = quantity;
  await cart.save();
  await cart.populate("items.book");

  return cart;
};

export const removeCartItem = async (userId, itemIndex) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new Error("Cart not found");
  }

  if (itemIndex < 0 || itemIndex >= cart.items.length) {
    throw new Error("Invalid item index");
  }

  cart.items.splice(itemIndex, 1);
  await cart.save();
  await cart.populate("items.book");

  return cart;
};

export const mergeGuestCart = async (userId, guestItems) => {
  if (!Array.isArray(guestItems) || guestItems.length === 0) {
    return await getOrCreateCart(userId);
  }

  const cart = await getOrCreateCart(userId);

  for (const guestItem of guestItems) {
    const { book: bookId, format, quantity } = guestItem;

    // Validate book exists
    const book = await Book.findById(bookId);
    if (!book) continue;

    // Validate format exists
    const bookFormat = book.formats.find((f) => f.format === format);
    if (!bookFormat) continue;

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.book.toString() === bookId && item.format === format
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ book: bookId, format, quantity });
    }
  }

  await cart.save();
  await cart.populate("items.book");

  return cart;
};

export const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new Error("Cart not found");
  }

  cart.items = [];
  await cart.save();

  return cart;
};

export const validateCartInventory = async (cart) => {
  const errors = [];

  for (const item of cart.items) {
    const book = await Book.findById(item.book);
    if (!book) {
      errors.push(`Book not found: ${item.book}`);
      continue;
    }

    const bookFormat = book.formats.find((f) => f.format === item.format);
    if (!bookFormat) {
      errors.push(`Format ${item.format} not available for ${book.title}`);
      continue;
    }

    // E-Books have unlimited availability
    if (item.format !== "E-Book" && bookFormat.availableCopies < item.quantity) {
      errors.push(
        `Insufficient copies of ${book.title} (${item.format}). Available: ${bookFormat.availableCopies}, Requested: ${item.quantity}`
      );
    }
  }

  return errors;
};

export default {
  getOrCreateCart,
  addItemToCart,
  updateCartItemQuantity,
  removeCartItem,
  mergeGuestCart,
  clearCart,
  validateCartInventory,
};
