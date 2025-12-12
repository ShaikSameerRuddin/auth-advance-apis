import dotenv from "dotenv";
dotenv.config();

export const DB_Url = process.env.DBUrl || "";

export const DB_Name = process.env.BD_NAME || "";
