
import mongoose from "mongoose";
import "dotenv/config";

export async function connectWorkerDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("📊 Worker connected to MongoDB");
    } catch (error) {
        console.error("❌ Worker MongoDB Connection Error:", error.message);
        process.exit(1);
    }
}
