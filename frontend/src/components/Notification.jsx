import { useEffect, useState } from "react";

const Notification = ({ message, type = "info", onClose, duration = 3000 }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onClose, 300); // Wait for exit animation
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 300);
  };

  const getStyles = () => {
    const baseStyles = {
      position: "relative",
      padding: "16px 24px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      minWidth: "300px",
      maxWidth: "500px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      animation: isExiting ? "slideOut 0.3s ease-in" : "slideIn 0.3s ease-out",
      fontWeight: "500",
      transition: "all 0.3s ease-out",
    };

    const typeStyles = {
      success: {
        background: "#d4edda",
        color: "#155724",
        border: "1px solid #c3e6cb",
      },
      error: {
        background: "#f8d7da",
        color: "#721c24",
        border: "1px solid #f5c6cb",
      },
      warning: {
        background: "#fff3cd",
        color: "#856404",
        border: "1px solid #ffeaa7",
      },
      info: {
        background: "#d1ecf1",
        color: "#0c5460",
        border: "1px solid #bee5eb",
      },
    };

    return { ...baseStyles, ...typeStyles[type] };
  };

  const getIcon = () => {
    const icons = {
      success: "✓",
      error: "✕",
      warning: "⚠",
      info: "ℹ",
    };
    return icons[type] || icons.info;
  };

  return (
    <>
      <div style={getStyles()}>
        <span style={{ fontSize: "20px", fontWeight: "bold" }}>
          {getIcon()}
        </span>
        <span style={{ flex: 1 }}>{message}</span>
        <button
          onClick={handleClose}
          style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: "inherit",
            padding: "0 4px",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
            opacity: 0;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="position: fixed"] {
            right: 10px !important;
            left: 10px !important;
            min-width: auto !important;
            max-width: calc(100vw - 20px) !important;
          }
        }
      `}</style>
    </>
  );
};

export default Notification;
