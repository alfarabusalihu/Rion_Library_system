import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { booksAPI, getImageUrl } from "../utils/api";
import { useCart } from "../context/CartContext";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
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
  };

  const handleAddToCart = async () => {
    if (!selectedFormat) {
      alert("Please select a format");
      return;
    }

    try {
      await addToCart(book, selectedFormat, quantity);
      alert("Book added to cart!");
    } catch (error) {
      alert("Failed to add to cart: " + error.message);
    }
  };

  if (loading) return <div style={{ padding: "20px" }}>Loading...</div>;
  if (!book) return <div style={{ padding: "20px" }}>Book not found</div>;

  const selectedFormatData = book.formats.find((f) => f.format === selectedFormat);

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <button onClick={() => navigate("/")} style={{ marginBottom: "20px", padding: "8px 16px" }}>
        ← Back to Catalog
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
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
          <p style={{ padding: "10px", background: "#f5f5f5", borderRadius: "4px", display: "inline-block", marginBottom: "20px" }}>
            {book.category}
          </p>

          <p style={{ lineHeight: "1.6", marginBottom: "30px" }}>{book.description}</p>

          <div style={{ marginBottom: "20px" }}>
            <h3 style={{ marginBottom: "10px" }}>Available Formats:</h3>
            {book.formats.map((fmt) => (
              <div key={fmt.format} style={{ padding: "10px", border: selectedFormat === fmt.format ? "2px solid #007bff" : "1px solid #ddd", borderRadius: "4px", marginBottom: "10px", cursor: "pointer" }} onClick={() => setSelectedFormat(fmt.format)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong>{fmt.format}</strong>
                    <p style={{ fontSize: "14px", color: "#666", marginTop: "5px" }}>
                      {fmt.format === "E-Book" ? "Unlimited copies" : `${fmt.availableCopies} copies available`}
                    </p>
                  </div>
                  <div style={{ fontSize: "20px", fontWeight: "bold", color: "#007bff" }}>
                    ${fmt.rentalFee.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>Quantity:</label>
            <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} style={{ width: "80px", padding: "8px" }} />
          </div>

          <button onClick={handleAddToCart} disabled={selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1} style={{ width: "100%", padding: "15px", background: "#28a745", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}>
            Add to Cart - ${selectedFormatData ? (selectedFormatData.rentalFee * quantity).toFixed(2) : "0.00"}
          </button>

          {selectedFormatData?.format !== "E-Book" && selectedFormatData?.availableCopies < 1 && (
            <p style={{ color: "red", marginTop: "10px", textAlign: "center" }}>This format is currently unavailable</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
