import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ordersAPI } from "../utils/api";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrderById(orderId);
      setOrder(response.data.order);
    } catch (error) {
      console.error("Failed to fetch order:", error);
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading order details...</div>;
  }

  if (!order) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Order Not Found</h1>
        <button onClick={() => navigate("/")} style={{ marginTop: "20px", padding: "10px 20px" }}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* Success Message */}
      <div style={{ background: "#d4edda", color: "#155724", padding: "20px", borderRadius: "8px", marginBottom: "30px", textAlign: "center" }}>
        <h1 style={{ marginBottom: "10px" }}>✓ Order Confirmed!</h1>
        <p>Your rental order has been successfully processed.</p>
        <p>A confirmation email with a PDF receipt has been sent to your email address.</p>
      </div>

      {/* Order Details */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Order Details</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <div>
            <p><strong>Order ID:</strong></p>
            <p style={{ fontSize: "14px", color: "#666" }}>{order._id}</p>
          </div>
          <div>
            <p><strong>Payment Status:</strong></p>
            <p style={{ fontSize: "14px", color: "#28a745", fontWeight: "bold" }}>{order.paymentStatus.toUpperCase()}</p>
          </div>
          <div>
            <p><strong>Rental Date:</strong></p>
            <p style={{ fontSize: "14px", color: "#666" }}>{new Date(order.rentalDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p><strong>Due Date:</strong></p>
            <p style={{ fontSize: "14px", color: "#d9534f", fontWeight: "bold" }}>{new Date(order.dueDate).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Rented Books */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Rented Books</h2>
        
        {order.items.map((item, index) => (
          <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "15px 0", borderBottom: index < order.items.length - 1 ? "1px solid #ddd" : "none" }}>
            <div>
              <p style={{ fontWeight: "bold", marginBottom: "5px" }}>{item.bookTitle}</p>
              <p style={{ fontSize: "14px", color: "#666" }}>
                Format: {item.format} | Quantity: {item.quantity}
              </p>
              <p style={{ fontSize: "14px", color: "#666" }}>
                ${item.unitFee.toFixed(2)} × {item.quantity}
              </p>
            </div>
            <div style={{ fontWeight: "bold", fontSize: "18px" }}>
              ${item.subtotal.toFixed(2)}
            </div>
          </div>
        ))}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", paddingTop: "20px", borderTop: "2px solid #333", fontSize: "24px", fontWeight: "bold" }}>
          <span>Total Amount:</span>
          <span style={{ color: "#007bff" }}>${order.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* Important Notice */}
      <div style={{ background: "#fff3cd", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h3 style={{ marginBottom: "10px", color: "#856404" }}>Important Reminder</h3>
        <p style={{ color: "#856404", marginBottom: "10px" }}>
          Please return all rented books by <strong>{new Date(order.dueDate).toLocaleDateString()}</strong> to avoid late fees.
        </p>
        <p style={{ color: "#856404" }}>
          A confirmation email with your PDF receipt has been sent. Please check your inbox.
        </p>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
        <button onClick={() => navigate("/orders")} style={{ padding: "12px 24px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          View My Rentals
        </button>
        <button onClick={() => navigate("/")} style={{ padding: "12px 24px", background: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Browse More Books
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
