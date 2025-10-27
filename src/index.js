import dotenv from "dotenv"
import express from "express"
import connectDB from "./config/db.config.js"
import router from "./routes/index.routes.js"
import cookieParser from "cookie-parser"

// Environment Variables
dotenv.config({
    path: "./.env"
})

const app = express()
const port = process.env.PORT || 3000

// middlewares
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
        console.error("Server Error: ", error.message)
    }
}
startServer()
