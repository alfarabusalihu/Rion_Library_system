import * as cartService from "../services/cartService.js";

export const getCart = async (req, res) => {
  try {
    const cart = await cartService.getOrCreateCart(req.user._id);

    res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve cart",
      error: error.message,
    });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { bookId, format, quantity = 1 } = req.body;

    if (!bookId || !format) {
      return res.status(400).json({
        success: false,
        message: "Book ID and format are required",
      });
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await cartService.addItemToCart(req.user._id, bookId, format, quantity);

    res.status(200).json({
      success: true,
      message: "Item added to cart",
      cart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(400).json({
      success: false,
      message: error.message || "Failed to add item to cart",
    });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { itemIndex } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid quantity is required",
      });
    }

    const cart = await cartService.updateCartItemQuantity(
      req.user._id,
      parseInt(itemIndex),
      quantity
    );

    res.status(200).json({
      success: true,
      message: "Cart item updated",
      cart,
    });
  } catch (error) {
    console.error("Update cart item error:", error);
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update cart item",
    });
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const { itemIndex } = req.params;

    const cart = await cartService.removeCartItem(req.user._id, parseInt(itemIndex));

    res.status(200).json({
      success: true,
      message: "Item removed from cart",
      cart,
    });
  } catch (error) {
    console.error("Remove cart item error:", error);
    res.status(400).json({
      success: false,
      message: error.message || "Failed to remove cart item",
    });
  }
};

export const mergeCart = async (req, res) => {
  try {
    const { guestItems } = req.body;

    if (!Array.isArray(guestItems)) {
      return res.status(400).json({
        success: false,
        message: "Guest items must be an array",
      });
    }

    const cart = await cartService.mergeGuestCart(req.user._id, guestItems);

    res.status(200).json({
      success: true,
      message: "Guest cart merged successfully",
      cart,
    });
  } catch (error) {
    console.error("Merge cart error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to merge cart",
    });
  }
};

export const clearCart = async (req, res) => {
  try {
    const cart = await cartService.clearCart(req.user._id);

    res.status(200).json({
      success: true,
      message: "Cart cleared",
      cart,
    });
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to clear cart",
    });
  }
};

export default {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  mergeCart,
  clearCart,
};
