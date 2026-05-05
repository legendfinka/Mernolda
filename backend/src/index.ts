import dotenv from "dotenv";
import express from "express";
import type { Express } from "express";
import { connectDB } from "./config/db.js";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
