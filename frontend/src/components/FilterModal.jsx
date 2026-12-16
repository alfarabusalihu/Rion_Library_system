const FilterModal = ({
  isOpen,
  onClose,
  category,
  setCategory,
  format,
  setFormat,
  availability,
  setAvailability,
  onClear,
  onApply,
  activeFilterCount,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 999,
          backdropFilter: "blur(6px)",
        }}
      />

      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          zIndex: 1000,
          width: "90%",
          maxWidth: "500px",
          maxHeight: "80vh",
          overflow: "auto",
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: "24px",
            borderBottom: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            background: "white",
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "24px", color: "#2c3e50" }}>
            Filter Books
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "32px",
              color: "#6c757d",
              cursor: "pointer",
              padding: 0,
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div style={{ padding: "24px" }}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#2c3e50",
                fontSize: "14px",
              }}
            >
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: "100%",
                height: "48px",
                padding: "0 16px",
                borderRadius: "8px",
                border: "2px solid #dee2e6",
                fontSize: "16px",
                cursor: "pointer",
                outline: "none",
                boxSizing: "border-box",
                background: "white",
              }}
            >
              <option value="">All Categories</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Academic">Academic</option>
              <option value="Comics">Comics</option>
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#2c3e50",
                fontSize: "14px",
              }}
            >
              Format
            </label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              style={{
                width: "100%",
                height: "48px",
                padding: "0 16px",
                borderRadius: "8px",
                border: "2px solid #dee2e6",
                fontSize: "16px",
                cursor: "pointer",
                outline: "none",
                boxSizing: "border-box",
                background: "white",
              }}
            >
              <option value="">All Formats</option>
              <option value="Hardcover">Hardcover</option>
              <option value="Paperback">Paperback</option>
              <option value="E-Book">E-Book</option>
            </select>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#2c3e50",
                fontSize: "14px",
              }}
            >
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              style={{
                width: "100%",
                height: "48px",
                padding: "0 16px",
                borderRadius: "8px",
                border: "2px solid #dee2e6",
                fontSize: "16px",
                cursor: "pointer",
                outline: "none",
                boxSizing: "border-box",
                background: "white",
              }}
            >
              <option value="">All Availability</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          {/* Active Filters Summary */}
          {activeFilterCount > 0 && (
            <div
              style={{
                padding: "16px",
                background: "#f8f9fa",
                borderRadius: "8px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  color: "#6c757d",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Active Filters:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {category && (
                  <span
                    style={{
                      background: "#667eea",
                      color: "white",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {category}
                  </span>
                )}
                {format && (
                  <span
                    style={{
                      background: "#667eea",
                      color: "white",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {format}
                  </span>
                )}
                {availability && (
                  <span
                    style={{
                      background: "#667eea",
                      color: "white",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {availability === "available" ? "Available" : "Unavailable"}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={onClear}
              style={{
                flex: 1,
                height: "48px",
                background: "white",
                color: "#495057",
                border: "2px solid #dee2e6",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.background = "#e9ecef")}
              onMouseOut={(e) => (e.target.style.background = "white")}
            >
              Clear
            </button>
            <button
              onClick={onApply}
              style={{
                flex: 2,
                height: "48px",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "background 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.background = "#5568d3")}
              onMouseOut={(e) => (e.target.style.background = "#667eea")}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterModal;
