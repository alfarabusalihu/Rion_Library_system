import "dotenv/config";
import app from "./app.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import connectDB from "./config/db.js";
import { initGridFS } from "./config/gridfs.js";
import { validateEnv } from "./config/validateEnv.js";

const startServer = async () => {
  try {
    console.log("Starting Library Rental API...\n");
    const env = validateEnv();
    await connectDB();
    initGridFS();
    const PORT = env.PORT;
    app.listen(PORT, () => {
      console.log("\n Server started successfully!");
      console.log(`📡 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("\n Failed to start server:");
    console.error(error.message);
    process.exit(1);
  }
};

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (error) => {
  console.error("Unhandled Rejection:", error);
  process.exit(1);
});

startServer();