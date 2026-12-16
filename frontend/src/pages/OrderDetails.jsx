import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ordersAPI } from "../utils/api";

const OrderDetails = () => {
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
        <button onClick={() => navigate("/orders")} style={{ marginTop: "20px", padding: "10px 20px" }}>
          Back to Orders
        </button>
      </div>
    );
  }

  const isOverdue = new Date(order.dueDate) < new Date() && order.orderStatus === "active";

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <button onClick={() => navigate("/orders")} style={{ marginBottom: "20px", padding: "8px 16px" }}>
        ← Back to My Rentals
      </button>

      <h1 style={{ marginBottom: "30px" }}>Order Details</h1>

      {/* Order Status Banner */}
      {isOverdue && (
        <div style={{ background: "#f8d7da", color: "#721c24", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
          <strong>⚠ This rental is overdue!</strong> Please return the books as soon as possible to avoid additional late fees.
        </div>
      )}

      {/* Order Information */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Order Information</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Order ID</p>
            <p style={{ fontWeight: "bold" }}>{order._id}</p>
          </div>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Order Status</p>
            <p style={{ fontWeight: "bold", color: order.orderStatus === "active" ? "#28a745" : "#666" }}>
              {order.orderStatus.toUpperCase()}
            </p>
          </div>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Payment Status</p>
            <p style={{ fontWeight: "bold", color: "#28a745" }}>
              {order.paymentStatus.toUpperCase()}
            </p>
          </div>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Total Amount</p>
            <p style={{ fontWeight: "bold", fontSize: "20px", color: "#007bff" }}>
              ${order.totalAmount.toFixed(2)}
            </p>
          </div>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Rental Date</p>
            <p style={{ fontWeight: "bold" }}>{new Date(order.rentalDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p style={{ color: "#666", fontSize: "14px" }}>Due Date</p>
            <p style={{ fontWeight: "bold", color: isOverdue ? "#d9534f" : "#28a745" }}>
              {new Date(order.dueDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Rented Books */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
        <h2 style={{ marginBottom: "15px" }}>Rented Books</h2>
        
        <div style={{ background: "white", borderRadius: "4px" }}>
          {order.items.map((item, index) => (
            <div key={index} style={{ padding: "15px", borderBottom: index < order.items.length - 1 ? "1px solid #ddd" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: "5px" }}>{item.bookTitle}</h3>
                  <p style={{ color: "#666", fontSize: "14px", marginBottom: "5px" }}>
                    Format: {item.format}
                  </p>
                  <p style={{ color: "#666", fontSize: "14px" }}>
                    Quantity: {item.quantity} × ${item.unitFee.toFixed(2)}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: "bold", fontSize: "18px", color: "#007bff" }}>
                    ${item.subtotal.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          <div style={{ padding: "20px", background: "#f9f9f9", display: "flex", justifyContent: "space-between", fontSize: "20px", fontWeight: "bold" }}>
            <span>Total Amount:</span>
            <span style={{ color: "#007bff" }}>${order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Rental Information */}
      <div style={{ background: "#e7f3ff", padding: "20px", borderRadius: "8px" }}>
        <h3 style={{ marginBottom: "10px" }}>Rental Information</h3>
        <p style={{ marginBottom: "5px" }}>
          <strong>Rental Period:</strong> 14 days
        </p>
        <p style={{ marginBottom: "5px" }}>
          <strong>Return By:</strong> {new Date(order.dueDate).toLocaleDateString()}
        </p>
        <p style={{ marginTop: "15px", fontSize: "14px", color: "#004085" }}>
          A confirmation email with PDF receipt was sent to your email address when this order was placed.
        </p>
      </div>
    </div>
  );
};

export default OrderDetails;
