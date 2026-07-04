import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// 1. CORS Setup (Security configuration)
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

// 2. Data Parsers (Data ko samajhne ke liye)
app.use(express.json({ limit: "16kb" })); // JSON data ka size limit set kiya
app.use(express.urlencoded({ extended: true, limit: "16kb" })); // URL se aane wale data ke liye
app.use(express.static("public")); // Files/images ko temporary store karne ke liye public folder

// 3. Cookie Parser Setup
app.use(cookieParser());

// Yahan aage ja kar hum apne Routes import aur use karenge (jaise user, product routes)

export { app };