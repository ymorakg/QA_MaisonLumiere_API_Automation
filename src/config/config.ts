import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  baseUrl: process.env.BASE_URL || "http://127.0.0.1:8000",
  adminEmail: process.env.ADMIN_EMAIL || "",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  customerEmail: process.env.CUSTOMER_EMAIL || "",
  customerPassword: process.env.CUSTOMER_PASSWORD || "",
  timeout: Number(process.env.API_TIMEOUT) || 30000,
};
