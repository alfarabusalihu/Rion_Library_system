import { useNavigate } from "react-router-dom";
import { getImageUrl } from "../utils/api";

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/book/${book._id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="stagger-item"
      style={{
        border: "1px solid #e9ecef",
        borderRadius: "12px",
        padding: "16px",
        background: "#fff",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {book.coverImageId && (
        <img
          src={getImageUrl(book.coverImageId)}
          alt={book.title}
          style={{
            width: "100%",
            height: "220px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "12px",
          }}
        />
      )}
      <h3
        style={{
          fontSize: "18px",
          marginBottom: "6px",
          color: "#2c3e50",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {book.title}
      </h3>
      <p style={{ color: "#7f8c8d", marginBottom: "12px", fontSize: "14px" }}>
        by {book.author}
      </p>
      <p
        style={{
          fontSize: "14px",
          marginBottom: "12px",
          lineHeight: "1.5",
          color: "#6c757d",
        }}
      >
        {book.description.substring(0, 100)}...
      </p>

      <div
        style={{
          marginBottom: "12px",
          borderTop: "1px solid #e9ecef",
          paddingTop: "12px",
        }}
      >
        {book.formats.map((fmt) => (
          <div
            key={fmt.format}
            style={{
              fontSize: "13px",
              marginBottom: "6px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontWeight: "500" }}>{fmt.format}:</span>
            <span style={{ color: "#667eea", fontWeight: "600" }}>
              ${fmt.rentalFee} (
              {fmt.format === "E-Book" ? "∞" : `${fmt.availableCopies} left`})
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/book/${book._id}`);
        }}
        style={{
          width: "100%",
          height: "48px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "15px",
          fontWeight: "600",
          transition: "background 0.3s",
          marginTop: "auto",
        }}
        onMouseOver={(e) => (e.target.style.background = "#5568d3")}
        onMouseOut={(e) => (e.target.style.background = "#667eea")}
      >
        View Details
      </button>
    </div>
  );
};

export default BookCard;
