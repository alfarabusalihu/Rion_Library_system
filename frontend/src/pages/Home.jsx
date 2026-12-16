import { useState, useEffect } from "react";
import { booksAPI, getImageUrl } from "../utils/api";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState("");
  const [availability, setAvailability] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, [search, category, format, availability, page]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
      };

      if (search) params.search = search;
      if (category) params.category = category;
      if (format) params.format = format;
      if (availability) params.available = availability === "available";

      const response = await booksAPI.getBooks(params);
      setBooks(response.data.books);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (book, selectedFormat) => {
    try {
      await addToCart(book, selectedFormat, 1);
      alert("Book added to cart!");
    } catch (error) {
      alert("Failed to add to cart: " + error.message);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto" }}>
      <h1>Library Book Rental</h1>

      {/* Search and Filters */}
      <div style={{ marginBottom: "30px", background: "#f5f5f5", padding: "20px", borderRadius: "8px" }}>
        <form onSubmit={handleSearch} style={{ marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Search books by title, author, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "100%", padding: "10px", fontSize: "16px" }}
          />
        </form>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} style={{ padding: "8px" }}>
            <option value="">All Categories</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Academic">Academic</option>
            <option value="Comics">Comics</option>
          </select>

          <select value={format} onChange={(e) => { setFormat(e.target.value); setPage(1); }} style={{ padding: "8px" }}>
            <option value="">All Formats</option>
            <option value="Hardcover">Hardcover</option>
            <option value="Paperback">Paperback</option>
            <option value="E-Book">E-Book</option>
          </select>

          <select value={availability} onChange={(e) => { setAvailability(e.target.value); setPage(1); }} style={{ padding: "8px" }}>
            <option value="">All Availability</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>

          <button onClick={() => { setSearch(""); setCategory(""); setFormat(""); setAvailability(""); setPage(1); }} style={{ padding: "8px 16px" }}>
            Clear Filters
          </button>
        </div>
      </div>

      {/* Books Grid */}
      {loading ? (
        <p>Loading books...</p>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px", marginBottom: "30px" }}>
            {books.map((book) => (
              <div key={book._id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "15px", background: "#fff" }}>
                {book.coverImageId && (
                  <img src={getImageUrl(book.coverImageId)} alt={book.title} style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "4px", marginBottom: "10px" }} />
                )}
                <h3 style={{ fontSize: "18px", marginBottom: "5px" }}>{book.title}</h3>
                <p style={{ color: "#666", marginBottom: "5px" }}>by {book.author}</p>
                <p style={{ fontSize: "14px", marginBottom: "10px", color: "#888" }}>{book.category}</p>
                <p style={{ fontSize: "14px", marginBottom: "10px", lineHeight: "1.4" }}>{book.description.substring(0, 100)}...</p>

                <div style={{ marginBottom: "10px" }}>
                  {book.formats.map((fmt) => (
                    <div key={fmt.format} style={{ fontSize: "13px", marginBottom: "5px", display: "flex", justifyContent: "space-between" }}>
                      <span>{fmt.format}:</span>
                      <span>${fmt.rentalFee} ({fmt.format === "E-Book" ? "Unlimited" : `${fmt.availableCopies} available`})</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => navigate(`/book/${book._id}`)} style={{ flex: 1, padding: "8px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: "8px 16px" }}>
                Previous
              </button>
              <span style={{ padding: "8px 16px" }}>Page {page} of {pagination.totalPages}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={page >= pagination.totalPages} style={{ padding: "8px 16px" }}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
