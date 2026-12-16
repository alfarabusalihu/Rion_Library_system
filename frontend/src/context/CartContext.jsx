import { createContext, useContext, useState, useEffect } from "react";
import { cartAPI } from "../utils/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadServerCart();
    } else {
      loadGuestCart();
    }
  }, [isAuthenticated]);

  const loadGuestCart = () => {
    const guestCart = localStorage.getItem("guestCart");
    if (guestCart) {
      setCart(JSON.parse(guestCart));
    } else {
      setCart({ items: [] });
    }
  };

  const saveGuestCart = (cartData) => {
    localStorage.setItem("guestCart", JSON.stringify(cartData));
    setCart(cartData);
  };

  const loadServerCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      setCart(response.data.cart);
    } catch (error) {
      console.error("Failed to load cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const mergeGuestCart = async () => {
    const guestCart = localStorage.getItem("guestCart");
    if (guestCart) {
      try {
        const { items } = JSON.parse(guestCart);
        const response = await cartAPI.mergeCart(items);
        setCart(response.data.cart);
        localStorage.removeItem("guestCart");
      } catch (error) {
        console.error("Failed to merge cart:", error);
      }
    }
  };

  const addToCart = async (book, format, quantity = 1) => {
    if (isAuthenticated) {
      try {
        const response = await cartAPI.addToCart({
          bookId: book._id,
          format,
          quantity,
        });
        setCart(response.data.cart);
      } catch (error) {
        throw error;
      }
    } else {
      const newCart = { ...cart };
      const existingIndex = newCart.items.findIndex(
        (item) => item.book._id === book._id && item.format === format
      );

      if (existingIndex > -1) {
        newCart.items[existingIndex].quantity += quantity;
      } else {
        newCart.items.push({ book, format, quantity });
      }

      saveGuestCart(newCart);
    }
  };

  const updateQuantity = async (itemIndex, quantity) => {
    if (isAuthenticated) {
      try {
        const response = await cartAPI.updateCartItem(itemIndex, { quantity });
        setCart(response.data.cart);
      } catch (error) {
        throw error;
      }
    } else {
      const newCart = { ...cart };
      if (newCart.items[itemIndex]) {
        newCart.items[itemIndex].quantity = quantity;
        saveGuestCart(newCart);
      }
    }
  };

  const removeItem = async (itemIndex) => {
    if (isAuthenticated) {
      try {
        const response = await cartAPI.removeCartItem(itemIndex);
        setCart(response.data.cart);
      } catch (error) {
        throw error;
      }
    } else {
      const newCart = { ...cart };
      newCart.items.splice(itemIndex, 1);
      saveGuestCart(newCart);
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await cartAPI.clearCart();
        setCart({ items: [] });
      } catch (error) {
        throw error;
      }
    } else {
      localStorage.removeItem("guestCart");
      setCart({ items: [] });
    }
  };

  const getCartTotal = () => {
    return cart.items.reduce((total, item) => {
      const format = item.book.formats?.find((f) => f.format === item.format);
      return total + (format?.rentalFee || 0) * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    mergeGuestCart,
    getCartTotal,
    getCartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
