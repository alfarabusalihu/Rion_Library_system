import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";
import { getImageUrl } from "../utils/api";

const Cart = () => {
  const { cart, updateQuantity, removeItem, getCartTotal, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const notification = useNotification();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      notification.warning("Please login to checkout");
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
        <button onClick={() => navigate("/")} style={{ height: "48px", padding: "0 32px", background: "#667eea", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
          Browse Books
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "30px" }}>Your Rental Cart</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "30px" }} className="cart-layout">
        {/* Cart Items */}
        <div>
          {cart.items.map((item, index) => {
            const format = item.book.formats?.find((f) => f.format === item.format);
            const subtotal = format ? format.rentalFee * item.quantity : 0;
            const available = format?.format === 'E-Book' ? '∞' : format?.availableCopies || 0;
            const exceedsStock = item.quantity > available && format?.format !== 'E-Book';

            return (
              <div key={index} style={{ display: "flex", flexDirection: "column", gap: "15px", padding: "20px", background: "#f5f5f5", borderRadius: "8px", marginBottom: "15px", border: exceedsStock ? "2px solid #ffc107" : "none" }}>
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                  {item.book.coverImageId && (
                    <img src={getImageUrl(item.book.coverImageId)} alt={item.book.title} style={{ width: "100px", minWidth: "100px", height: "140px", objectFit: "cover", borderRadius: "4px" }} />
                  )}
                  
                  <div style={{ flex: 1, minWidth: "200px" }}>
                    <h3 style={{ marginBottom: "5px" }}>{item.book.title}</h3>
                    <p style={{ color: "#666", marginBottom: "10px" }}>by {item.book.author}</p>
                    <p style={{ marginBottom: "10px" }}>
                      <strong>Format:</strong> {item.format}
                    </p>
                    <p style={{ marginBottom: "10px" }}>
                      <strong>Rental Fee:</strong> ${format?.rentalFee.toFixed(2)} per book
                    </p>
                    <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                      <strong>In Stock:</strong>{' '}
                      <span style={{
                        color: available === 0 ? '#dc3545' : (available < 5 && available !== '∞') ? '#ffc107' : '#28a745',
                        fontWeight: 'bold'
                      }}>
                        {format?.format === 'E-Book' ? 'Unlimited' : `${available} available`}
                      </span>
                    </p>

                    {exceedsStock && (
                      <div style={{
                        background: '#fff3cd',
                        border: '1px solid #ffc107',
                        borderRadius: '6px',
                        padding: '10px',
                        marginTop: '10px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px'
                      }}>
                        <span style={{ fontSize: '18px' }}>⚠️</span>
                        <div>
                          <strong style={{ color: '#856404', display: 'block', marginBottom: '4px' }}>Limited Stock!</strong>
                          <p style={{ margin: 0, fontSize: '13px', color: '#856404' }}>
                            Only {available} available. Please reduce quantity.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ textAlign: "right", minWidth: "120px" }}>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#007bff", marginBottom: "10px" }}>
                      ${subtotal.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "15px", alignItems: "center", flexWrap: "wrap", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
                  <label style={{ fontWeight: "500" }}>Quantity:</label>
                  <input 
                    type="number" 
                    min="1" 
                    max={format?.format === 'E-Book' ? 100 : available}
                    value={item.quantity} 
                    onChange={(e) => {
                      const newQty = parseInt(e.target.value) || 1;
                      const maxQty = format?.format === 'E-Book' ? 100 : available;
                      updateQuantity(index, Math.min(newQty, maxQty));
                    }}
                    style={{ width: "80px", height: "48px", padding: "0 12px", fontSize: "16px", borderRadius: "8px", border: "2px solid #dee2e6", outline: "none", boxSizing: "border-box" }} 
                  />
                  
                  {exceedsStock && (
                    <button 
                      onClick={() => updateQuantity(index, available)}
                      style={{ 
                        height: "48px",
                        padding: "0 20px", 
                        background: "#28a745", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "8px", 
                        cursor: "pointer",
                        fontSize: "15px",
                        fontWeight: "600"
                      }}
                    >
                      Fix ({available})
                    </button>
                  )}

                  <button onClick={() => removeItem(index)} style={{ height: "48px", padding: "0 20px", background: "#dc3545", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", marginLeft: "auto", fontSize: "15px", fontWeight: "600" }}>
                    Remove
                  </button>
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

            <button onClick={handleCheckout} style={{ width: "100%", height: "48px", background: "#28a745", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer", marginBottom: "12px" }}>
              Proceed to Checkout
            </button>

            <button onClick={() => navigate("/")} style={{ width: "100%", height: "48px", background: "white", color: "#667eea", border: "2px solid #667eea", borderRadius: "8px", cursor: "pointer", fontSize: "15px", fontWeight: "600" }}>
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

      <style>{`
        @media (min-width: 769px) {
          .cart-layout {
            grid-template-columns: 2fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
