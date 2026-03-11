import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.FLUTTERWAVE_SECRET_KEY) {
  throw new Error("❌ FLUTTERWAVE_SECRET_KEY não está definido");
}

const flutterwave = axios.create({
  baseURL: "https://api.flutterwave.com/v3",
  headers: {
    Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export default flutterwave;
