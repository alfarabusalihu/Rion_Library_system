import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ordersAPI } from "../utils/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrders({ page, limit: 10 });
      setOrders(response.data.orders);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center", maxWidth: "600px", margin: "50px auto" }}>
        <h1>No Rental History</h1>
        <p style={{ marginTop: "20px", marginBottom: "30px" }}>You haven't rented any books yet.</p>
        <button onClick={() => navigate("/")} style={{ padding: "12px 24px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", cursor: "pointer" }}>
          Browse Books
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "30px" }}>My Rental History</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {orders.map((order) => (
          <div key={order._id} style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #ddd" }}>
              <div>
                <p style={{ fontSize: "12px", color: "#666" }}>Order ID</p>
                <p style={{ fontWeight: "bold" }}>{order._id}</p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#666" }}>Rental Date</p>
                <p style={{ fontWeight: "bold" }}>{new Date(order.rentalDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#666" }}>Due Date</p>
                <p style={{ fontWeight: "bold", color: new Date(order.dueDate) < new Date() ? "#d9534f" : "#28a745" }}>
                  {new Date(order.dueDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#666" }}>Total</p>
                <p style={{ fontWeight: "bold", fontSize: "18px", color: "#007bff" }}>
                  ${order.totalAmount.toFixed(2)}
                </p>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "#666" }}>Status</p>
                <p style={{ fontWeight: "bold", color: order.orderStatus === "active" ? "#28a745" : "#666" }}>
                  {order.orderStatus.toUpperCase()}
                </p>
              </div>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <p style={{ fontWeight: "bold", marginBottom: "10px" }}>Books ({order.items.length}):</p>
              {order.items.map((item, index) => (
                <div key={index} style={{ padding: "8px 0", display: "flex", justifyContent: "space-between" }}>
                  <span>
                    {item.bookTitle} - {item.format} (×{item.quantity})
                  </span>
                  <span style={{ fontWeight: "bold" }}>${item.subtotal.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <button onClick={() => navigate(`/order/${order._id}`)} style={{ padding: "8px 16px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "30px" }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: "8px 16px" }}>
            Previous
          </button>
          <span style={{ padding: "8px 16px" }}>Page {page} of {pagination.totalPages}</span>
          <button onClick={() => setPage(p => p + 1)} disabled={page >= pagination.totalPages} style={{ padding: "8px 16px" }}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
