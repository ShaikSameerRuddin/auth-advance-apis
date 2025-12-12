import express from "express";
import { connectDB } from "./config";

const app = express();

const PORT = process.env.PORT || "4000";

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on the ${PORT}`);
    });
  } catch (error) {}
};

startServer();
