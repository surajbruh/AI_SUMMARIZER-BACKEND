import express from "express"
import authRouter from "./auth.routes.js"
import appRouter from "./app.routes.js"
import { fileURLToPath } from "url"
import { dirname, join } from "path"

const router = express.Router()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

router.use("/api/auth", authRouter)
router.use("/api/app", appRouter)

router.get('/', (req, res) => {
    res.sendFile(join(__dirname, "../public/index.html"), (error) => {
        if (error) {
            console.error("UNABLE TO SERVE STATIC FILE", error.message)
            return res.status(500).json("Something went wrong")
        }
    })
})

router.get("/health", (req, res) => {
    res.status(200).json({ status: "UP", uptime: process.uptime() })
})

export default router