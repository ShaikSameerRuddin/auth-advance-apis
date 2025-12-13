import dotenv from "dotenv";
dotenv.config();

export const DB_URL = process.env.DBUrl || "";

export const DB_NAME = process.env.BD_NAME || "";
