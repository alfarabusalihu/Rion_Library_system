import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../utils/api";

const Cart = () => {
  const { cart, updateQuantity, removeItem, getCartTotal, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert("Please login to checkout");
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading cart...</div>;
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center", maxWidth: "600px", margin: "50px auto" }}>
        <h1>Your Cart is Empty</h1>
        <p style={{ marginTop: "20px", marginBottom: "30px" }}>Browse our catalog and add some books to rent!</p>
        <button onClick={() => navigate("/")} style={{ padding: "12px 24px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", cursor: "pointer" }}>
          Browse Books
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "30px" }}>Your Rental Cart</h1>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}>
        {/* Cart Items */}
        <div>
          {cart.items.map((item, index) => {
            const format = item.book.formats?.find((f) => f.format === item.format);
            const subtotal = format ? format.rentalFee * item.quantity : 0;

            return (
              <div key={index} style={{ display: "flex", gap: "20px", padding: "20px", background: "#f5f5f5", borderRadius: "8px", marginBottom: "15px" }}>
                {item.book.coverImageId && (
                  <img src={getImageUrl(item.book.coverImageId)} alt={item.book.title} style={{ width: "100px", height: "140px", objectFit: "cover", borderRadius: "4px" }} />
                )}
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: "5px" }}>{item.book.title}</h3>
                  <p style={{ color: "#666", marginBottom: "10px" }}>by {item.book.author}</p>
                  <p style={{ marginBottom: "10px" }}>
                    <strong>Format:</strong> {item.format}
                  </p>
                  <p style={{ marginBottom: "10px" }}>
                    <strong>Rental Fee:</strong> ${format?.rentalFee.toFixed(2)} per book
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: "15px", marginTop: "15px" }}>
                    <label>Quantity:</label>
                    <input type="number" min="1" value={item.quantity} onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)} style={{ width: "70px", padding: "5px" }} />
                    
                    <button onClick={() => removeItem(index)} style={{ padding: "5px 15px", background: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                      Remove
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: "20px", fontWeight: "bold", color: "#007bff" }}>
                    ${subtotal.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div>
          <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", position: "sticky", top: "20px" }}>
            <h2 style={{ marginBottom: "20px" }}>Order Summary</h2>

            <div style={{ marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #ddd" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span>Items:</span>
                <span>{cart.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span>Rental Period:</span>
                <span>14 days</span>
              </div>
            </div>

            <div style={{ marginBottom: "20px", paddingBottom: "20px", borderBottom: "2px solid #333" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", fontWeight: "bold" }}>
                <span>Total:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <button onClick={handleCheckout} style={{ width: "100%", padding: "15px", background: "#28a745", color: "white", border: "none", borderRadius: "4px", fontSize: "18px", fontWeight: "bold", cursor: "pointer", marginBottom: "10px" }}>
              Proceed to Checkout
            </button>

            <button onClick={() => navigate("/")} style={{ width: "100%", padding: "10px", background: "white", color: "#007bff", border: "1px solid #007bff", borderRadius: "4px", cursor: "pointer" }}>
              Continue Shopping
            </button>

            {!isAuthenticated && (
              <p style={{ marginTop: "15px", fontSize: "14px", color: "#666", textAlign: "center" }}>
                You'll need to login before checkout
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
