import express from "express"
import router from "./routes/index.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express()

// middlewares
const allowedOrigins = [process.env.FRONTEND_URL]

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())

app.use(express.static("public"))
app.use("/", router)

export default app