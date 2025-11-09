import dotenv from "dotenv"
import redisClient from "./config/redis.config.js"
import mongoose from "mongoose"
import connectDB from "./config/db.config.js"
import app from "./app.js"

dotenv.config({ path: "./.env" })

const port = process.env.PORT || 3000

// START SERVER
async function startServer() {
    try {
        await redisClient.connect()
        console.log("🧱 REDIS CONNECTED")

        await connectDB()
        app.listen(port, () => {
            console.log(`🚀 SERVER IS RUNNING AT PORT ${port}`)
        })
    } catch (error) {
        console.error("⚠️  Server Error: ", error.message)
    }
}
startServer()

// GRACEFUL SHUTDOWN
process.on("SIGINT", async (signal) => {
    console.log("🪧 SERVER SHUTTING DOWN IN 3 SECONDS")
    try {
        await redisClient.quit()
        console.log("🧱 REDIS CLIENT DISCONNECTED")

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