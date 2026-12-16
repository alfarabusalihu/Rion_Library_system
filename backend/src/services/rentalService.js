import mongoose from "mongoose";
import Order from "../models/Order.js";
import Book from "../models/Book.js";
import Cart from "../models/Cart.js";

const RENTAL_DURATION_DAYS = 14;

export const calculateDueDate = (rentalDate = new Date()) => {
  const dueDate = new Date(rentalDate);
  dueDate.setDate(dueDate.getDate() + RENTAL_DURATION_DAYS);
  return dueDate;
};

export const calculateOrderTotal = async (cartItems) => {
  let total = 0;
  const orderItems = [];

  for (const item of cartItems) {
    const book = await Book.findById(item.book);
    if (!book) {
      throw new Error(`Book not found: ${item.book}`);
    }

    const bookFormat = book.formats.find((f) => f.format === item.format);
    if (!bookFormat) {
      throw new Error(`Format ${item.format} not available for ${book.title}`);
    }

    const subtotal = bookFormat.rentalFee * item.quantity;
    total += subtotal;

    orderItems.push({
      book: book._id,
      bookTitle: book.title,
      format: item.format,
      quantity: item.quantity,
      unitFee: bookFormat.rentalFee,
      subtotal,
    });
  }

  return { total, orderItems };
};

export const processCheckout = async (userId) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Get cart
    const cart = await Cart.findOne({ user: userId }).populate("items.book").session(session);
    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    // Validate inventory and calculate totals
    const { total, orderItems } = await calculateOrderTotal(cart.items);

    // Validate and update inventory for physical books
    for (const item of cart.items) {
      const book = await Book.findById(item.book._id).session(session);
      if (!book) {
        throw new Error(`Book not found: ${item.book._id}`);
      }

      const formatIndex = book.formats.findIndex((f) => f.format === item.format);
      if (formatIndex === -1) {
        throw new Error(`Format ${item.format} not available for ${book.title}`);
      }

      // Only decrement inventory for physical books
      if (item.format !== "E-Book") {
        if (book.formats[formatIndex].availableCopies < item.quantity) {
          throw new Error(
            `Insufficient copies of ${book.title} (${item.format}). Available: ${book.formats[formatIndex].availableCopies}`
          );
        }

        book.formats[formatIndex].availableCopies -= item.quantity;
        await book.save({ session });
      }
    }

    // Create order
    const rentalDate = new Date();
    const dueDate = calculateDueDate(rentalDate);

    const order = await Order.create(
      [
        {
          user: userId,
          items: orderItems,
          rentalDate,
          dueDate,
          totalAmount: total,
          paymentStatus: "paid", // Simulated payment
          orderStatus: "active",
        },
      ],
      { session }
    );

    // Clear cart
    cart.items = [];
    await cart.save({ session });

    await session.commitTransaction();
    return order[0];
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

export const getUserOrders = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const orders = await Order.find({ user: userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate("items.book");

  const total = await Order.countDocuments({ user: userId });

  return {
    orders,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalOrders: total,
      hasMore: skip + orders.length < total,
    },
  };
};

export const getOrderById = async (orderId, userId) => {
  const order = await Order.findOne({ _id: orderId, user: userId }).populate("items.book");

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};

export default {
  calculateDueDate,
  calculateOrderTotal,
  processCheckout,
  getUserOrders,
  getOrderById,
};
