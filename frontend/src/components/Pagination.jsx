const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "12px",
        marginTop: "40px",
        alignItems: "center",
      }}
    >
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        style={{
          width: "48px",
          height: "48px",
          background: currentPage === 1 ? "#e9ecef" : "#667eea",
          color: currentPage === 1 ? "#adb5bd" : "white",
          border: "none",
          borderRadius: "8px",
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          fontSize: "20px",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.3s",
        }}
        onMouseOver={(e) => {
          if (currentPage !== 1) e.target.style.background = "#5568d3";
        }}
        onMouseOut={(e) => {
          if (currentPage !== 1) e.target.style.background = "#667eea";
        }}
        title="Previous Page"
      >
        ←
      </button>

      <span
        style={{
          padding: "0 16px",
          fontSize: "15px",
          fontWeight: "600",
          color: "#495057",
        }}
      >
        {currentPage} / {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        style={{
          width: "48px",
          height: "48px",
          background: currentPage >= totalPages ? "#e9ecef" : "#667eea",
          color: currentPage >= totalPages ? "#adb5bd" : "white",
          border: "none",
          borderRadius: "8px",
          cursor: currentPage >= totalPages ? "not-allowed" : "pointer",
          fontSize: "20px",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.3s",
        }}
        onMouseOver={(e) => {
          if (currentPage < totalPages) e.target.style.background = "#5568d3";
        }}
        onMouseOut={(e) => {
          if (currentPage < totalPages) e.target.style.background = "#667eea";
        }}
        title="Next Page"
      >
        →
      </button>
    </div>
  );
};

export default Pagination;
