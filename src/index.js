import dotenv from "dotenv"
import express from "express"
import connectDB from "./config/db.config.js"
import router from "./routes/index.routes.js"
import cookieParser from "cookie-parser"
import mongoose from "mongoose"
import cors from "cors"

// Environment Variables
dotenv.config({
    path: "./.env"
})

const app = express()
const port = process.env.PORT || 3000

// middlewares
const allowedOrigins = [process.env.FRONTEND_URL]

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())

app.use("/", router)

async function startServer() {
    try {
        await connectDB()
        app.listen(port, () => {
            console.log(`🚀 SERVER IS RUNNING AT PORT ${port}`)
        })
    } catch (error) {
        console.error("⚠️ Server Error: ", error.message)
    }
}
startServer()

// GRACEFUL SHUTDOWN
process.on("SIGINT", async (signal) => {
    console.log("🪧 SERVER SHUTTING DOWN IN 3 SECONDS")
    try {
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close()
            console.log("📊 MONGO_DB CONNECTION CLOSED")
        }
        setTimeout(() => process.exit(0), 3000);
    } catch (error) {
        console.error("⚠️ ERROR DURING SHUTDONW:", error.message)
        setTimeout(() => process.exit(1), 250)
    }
})