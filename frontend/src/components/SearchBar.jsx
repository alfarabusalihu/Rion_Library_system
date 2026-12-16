const SearchBar = ({
  search,
  setSearch,
  searchQuery,
  activeFilterCount,
  onFilterClick,
  onClearAll,
}) => {
  return (
    <div
      style={{
        marginBottom: "30px",
        display: "flex",
        gap: "12px",
        alignItems: "stretch",
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: "1 1 200px", minWidth: "200px", position: "relative" }}>
        <input
          type="text"
          placeholder="🔍 Search by title, author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            height: "48px",
            padding: "0 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "2px solid #dee2e6",
            outline: "none",
            transition: "border-color 0.3s",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#667eea")}
          onBlur={(e) => (e.target.style.borderColor = "#dee2e6")}
        />
        {search && searchQuery !== search && (
          <span
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "13px",
              color: "#6c757d",
              fontStyle: "italic",
              animation: "fadeIn 0.3s ease-in",
            }}
          >
            Searching...
          </span>
        )}
      </div>

      <button
        onClick={onFilterClick}
        style={{
          width: "48px",
          height: "48px",
          minWidth: "48px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          transition: "background 0.3s",
          padding: 0,
        }}
        onMouseOver={(e) => (e.target.style.background = "#5568d3")}
        onMouseOut={(e) => (e.target.style.background = "#667eea")}
        title="Filters"
      >
        🔧
        {activeFilterCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              background: "#e74c3c",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              fontWeight: "bold",
              border: "2px solid white",
            }}
          >
            {activeFilterCount}
          </span>
        )}
      </button>

      {(search || activeFilterCount > 0) && (
        <button
          onClick={onClearAll}
          style={{
            padding: "0 20px",
            height: "48px",
            background: "white",
            color: "#495057",
            border: "2px solid #dee2e6",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
            transition: "all 0.3s",
            whiteSpace: "nowrap",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#e9ecef";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "white";
          }}
        >
          Clear All
        </button>
      )}
    </div>
  );
};

export default SearchBar;
