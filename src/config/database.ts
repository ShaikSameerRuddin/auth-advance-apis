import mongoose from "mongoose";
import { DB_Name, DB_Url } from "./env";

let isConnected = false;


export const connectDB = async (): Promise<void> => {
  console.log("Mongo URL =>", DB_Url);
  console.log("DB Name =>", DB_Name);
  if (isConnected) {
    console.log("Using existing MongoDB connection");
    return;
  }

  try {
    console.log("Connecting to MongoDB...");

    const conn = await mongoose.connect(`${DB_Url}`, {
      dbName: `${DB_Name}`,
    });

    isConnected = mongoose.connection.readyState === 1;

    if (isConnected) {
      console.log(`MongoDB connected: ${conn.connection.host}`);
    }
  } catch (error: any) {
    console.error("MongoDB connection error:", error.message);
    process.exit();
  }
};

mongoose.connection.on("connected", () => {
  console.log("✔ MongoDB Event: connected");
});

mongoose.connection.on("disconnected", () => {
  isConnected = false;
  console.log("⚠ MongoDB Event: disconnected");
});

mongoose.connection.on("error", (error: Error) => {
  console.error("❌ MongoDB Event: error ->", error.message);
});
