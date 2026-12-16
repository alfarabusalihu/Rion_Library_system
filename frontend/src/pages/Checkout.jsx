import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { checkoutAPI } from "../utils/api";

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await checkoutAPI.checkout();
      await clearCart();
      navigate(`/order-confirmation/${response.data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart.items || cart.items.length === 0) {
    navigate("/cart");
    return null;
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "30px" }}>Checkout</h1>

      {error && (
        <div style={{ background: "#f8d7da", color: "#721c24", padding: "15px", borderRadius: "4px", marginBottom: "20px" }}>
          {error}
        </div>
      )}

      {/* Customer Info */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Customer Information</h2>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>

      {/* Rental Details */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Rental Details</h2>
        <p><strong>Rental Period:</strong> 14 days</p>
        <p><strong>Due Date:</strong> {dueDate.toLocaleDateString()}</p>
        <p style={{ color: "#d9534f", marginTop: "10px" }}>
          Please return all books by the due date to avoid late fees.
        </p>
      </div>

      {/* Order Items */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Order Summary</h2>
        
        {cart.items.map((item, index) => {
          const format = item.book.formats?.find((f) => f.format === item.format);
          const subtotal = format ? format.rentalFee * item.quantity : 0;

          return (
            <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: index < cart.items.length - 1 ? "1px solid #ddd" : "none" }}>
              <div>
                <p style={{ fontWeight: "bold" }}>{item.book.title}</p>
                <p style={{ fontSize: "14px", color: "#666" }}>
                  {item.format} × {item.quantity} @ ${format?.rentalFee.toFixed(2)} each
                </p>
              </div>
              <div style={{ fontWeight: "bold" }}>
                ${subtotal.toFixed(2)}
              </div>
            </div>
          );
        })}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", paddingTop: "20px", borderTop: "2px solid #333", fontSize: "20px", fontWeight: "bold" }}>
          <span>Total Amount:</span>
          <span style={{ color: "#007bff" }}>${getCartTotal().toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Info */}
      <div style={{ background: "#fff3cd", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h3 style={{ marginBottom: "10px" }}>Payment Information</h3>
        <p style={{ fontSize: "14px" }}>
          This is a simulated checkout. No actual payment will be processed.
        </p>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "15px" }}>
        <button onClick={() => navigate("/cart")} disabled={loading} style={{ flex: 1, padding: "15px", background: "white", color: "#007bff", border: "1px solid #007bff", borderRadius: "4px", fontSize: "16px", cursor: "pointer" }}>
          Back to Cart
        </button>
        
        <button onClick={handleCheckout} disabled={loading} style={{ flex: 2, padding: "15px", background: "#28a745", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}>
          {loading ? "Processing..." : "Complete Rental"}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
