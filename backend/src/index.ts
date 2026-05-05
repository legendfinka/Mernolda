import dotenv from "dotenv";
import express from "express";
import type { Express } from "express";
import { connectDB } from "./config/db.js";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use("/api/items", itemRoutes);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
