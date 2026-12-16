import { useState, useEffect, useCallback } from "react";
import { booksAPI } from "../utils/api";
import SearchBar from "../components/SearchBar";
import FilterModal from "../components/FilterModal";
import BookCard from "../components/BookCard";
import Pagination from "../components/Pagination";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState("");
  const [availability, setAvailability] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(search);
      setPage(1); // Reset to first page on new search
    }, 500); // Wait 500ms after user stops typing

    return () => clearTimeout(timer);
  }, [search]);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
      };

      if (searchQuery) params.search = searchQuery;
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
  }, [searchQuery, category, format, availability, page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleClearFilters = () => {
    setSearch("");
    setSearchQuery("");
    setCategory("");
    setFormat("");
    setAvailability("");
    setPage(1);
  };

  const applyFilters = () => {
    setPage(1);
    setFilterModalOpen(false);
  };

  const activeFilterCount = [category, format, availability].filter(Boolean).length;

  return (
    <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto", overflowX: "hidden" }}>
      <h1 style={{ marginBottom: "10px", fontSize: "32px", color: "#2c3e50" }}>
        Discover Books
      </h1>
      <p style={{ marginBottom: "30px", color: "#7f8c8d", fontSize: "16px" }}>
        Search and rent from our collection of 24+ books
      </p>

      <SearchBar
        search={search}
        setSearch={setSearch}
        searchQuery={searchQuery}
        activeFilterCount={activeFilterCount}
        onFilterClick={() => setFilterModalOpen(true)}
        onClearAll={handleClearFilters}
      />

      <FilterModal
        isOpen={filterModalOpen}
        onClose={() => setFilterModalOpen(false)}
        category={category}
        setCategory={setCategory}
        format={format}
        setFormat={setFormat}
        availability={availability}
        setAvailability={setAvailability}
        onClear={handleClearFilters}
        onApply={applyFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Books Grid */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }} className="fade-in">
          <div style={{ fontSize: "48px", marginBottom: "20px" }}>📚</div>
          <p style={{ fontSize: "18px", color: "#7f8c8d" }}>Loading books...</p>
        </div>
      ) : books.length === 0 ? (
        <div
          className="fade-in"
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "#f8f9fa",
            borderRadius: "8px",
          }}
        >
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>📭</div>
          <h2 style={{ color: "#2c3e50", marginBottom: "10px" }}>
            No books found
          </h2>
          <p style={{ color: "#7f8c8d", marginBottom: "20px" }}>
            Try adjusting your search or filters
          </p>
          <button
            onClick={handleClearFilters}
            style={{
              height: "48px",
              padding: "0 32px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: "20px", color: "#6c757d", fontSize: "14px" }}>
            Showing {books.length} of {pagination.totalBooks} books
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
              marginBottom: "40px",
              minHeight: "400px",
            }}
          >
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
};

export default Home;
