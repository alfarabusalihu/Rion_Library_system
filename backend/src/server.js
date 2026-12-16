import "dotenv/config";
import app from "./app.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import connectDB from "./config/db.js";
import { initGridFS } from "./config/gridfs.js";

const PORT = process.env.PORT;

const startServer = async () => {
  await connectDB();
  initGridFS();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();