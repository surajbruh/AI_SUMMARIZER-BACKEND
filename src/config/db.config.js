import "dotenv/config"
import mongoose from "mongoose"

export default async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("📊 DATABASE CONNECTED")
    } catch (error) {
        console.error("MongoDB Error", error.message)
    }
}