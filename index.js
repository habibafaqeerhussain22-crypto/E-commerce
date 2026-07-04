import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});

// Database function ko call kar rahe hain
connectDB()
.then(() => {
    console.log("Database connection successful in main index!");
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
});