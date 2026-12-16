import { createContext, useContext, useState, useCallback } from "react";
import Notification from "../components/Notification";

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = "info", duration = 3000) => {
    const id = Date.now();
    setNotifications((prev) => {
      // Limit to 3 notifications
      const newNotifications = [...prev, { id, message, type, duration }];
      return newNotifications.slice(-3); // Keep only the last 3
    });
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  }, []);

  const value = {
    success: (message, duration) => showNotification(message, "success", duration),
    error: (message, duration) => showNotification(message, "error", duration),
    warning: (message, duration) => showNotification(message, "warning", duration),
    info: (message, duration) => showNotification(message, "info", duration),
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 9999, display: "flex", flexDirection: "column", gap: "12px" }}>
        {notifications.map((notif, index) => (
          <Notification
            key={notif.id}
            message={notif.message}
            type={notif.type}
            duration={notif.duration}
            onClose={() => removeNotification(notif.id)}
            style={{ position: "relative", top: 0, right: 0 }}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
