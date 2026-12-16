import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { booksAPI, getImageUrl } from "../utils/api";
import { useCart } from "../context/CartContext";
import { useNotification } from "../context/NotificationContext";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const notification = useNotification();

  const fetchBook = useCallback(async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getBookById(id);
      setBook(response.data.book);
      if (response.data.book.formats.length > 0) {
        setSelectedFormat(response.data.book.formats[0].format);
      }
    } catch (error) {
      console.error("Failed to fetch book:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBook();
  }, [fetchBook]);

  const handleAddToCart = async () => {
    if (!selectedFormat) {
      notification.warning("Please select a format");
      return;
    }

    try {
      await addToCart(book, selectedFormat, quantity);
      notification.success(`${book.title} added to cart!`);
    } catch (error) {
      notification.error("Failed to add to cart: " + error.message);
    }
  };

  if (loading) return <div style={{ padding: "20px" }}>Loading...</div>;
  if (!book) return <div style={{ padding: "20px" }}>Book not found</div>;

  const selectedFormatData = book.formats.find((f) => f.format === selectedFormat);

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <button onClick={() => navigate("/")} style={{ marginBottom: "20px", height: "48px", padding: "0 20px", background: "white", color: "#667eea", border: "2px solid #667eea", borderRadius: "8px", cursor: "pointer", fontSize: "15px", fontWeight: "600" }}>
        ← Back to Catalog
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }} className="book-details-layout">
        <div>
          {book.coverImageId ? (
            <img src={getImageUrl(book.coverImageId)} alt={book.title} style={{ width: "100%", borderRadius: "8px" }} />
          ) : (
            <div style={{ width: "100%", height: "400px", background: "#f0f0f0", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              No Image
            </div>
          )}
        </div>

        <div>
          <h1 style={{ marginBottom: "10px" }}>{book.title}</h1>
          <h3 style={{ color: "#666", marginBottom: "10px" }}>by {book.author}</h3>
          <p style={{ padding: "12px 20px", background: "#f5f5f5", borderRadius: "8px", display: "inline-block", marginBottom: "20px", fontSize: "14px", fontWeight: "600" }}>
            {book.category}
          </p>

          <p style={{ lineHeight: "1.6", marginBottom: "30px" }}>{book.description}</p>

          <div style={{ marginBottom: "24px" }}>
            <h3 style={{ marginBottom: "12px" }}>Available Formats:</h3>
            {book.formats.map((fmt) => (
              <div key={fmt.format} style={{ padding: "16px", border: selectedFormat === fmt.format ? "2px solid #667eea" : "2px solid #dee2e6", borderRadius: "8px", marginBottom: "12px", cursor: "pointer", transition: "all 0.2s" }} onClick={() => setSelectedFormat(fmt.format)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong style={{ fontSize: "16px" }}>{fmt.format}</strong>
                    <p style={{ fontSize: "14px", color: "#666", marginTop: "6px" }}>
                      {fmt.format === "E-Book" ? "Unlimited copies" : `${fmt.availableCopies} copies available`}
                    </p>
                  </div>
                  <div style={{ fontSize: "22px", fontWeight: "bold", color: "#667eea" }}>
                    ${fmt.rentalFee.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "15px" }}>Quantity:</label>
            <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} style={{ width: "100px", height: "48px", padding: "0 16px", fontSize: "16px", borderRadius: "8px", border: "2px solid #dee2e6", outline: "none", boxSizing: "border-box" }} />
          </div>

          <button onClick={handleAddToCart} disabled={selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1} style={{ width: "100%", height: "48px", background: selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1 ? "#6c757d" : "#28a745", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1 ? "not-allowed" : "pointer", opacity: selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1 ? 0.6 : 1 }}>
            Add to Cart - ${selectedFormatData ? (selectedFormatData.rentalFee * quantity).toFixed(2) : "0.00"}
          </button>

          {selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1 && (
            <p style={{ color: "#dc3545", marginTop: "12px", textAlign: "center", fontWeight: "600" }}>This format is currently unavailable</p>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .book-details-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default BookDetails;
