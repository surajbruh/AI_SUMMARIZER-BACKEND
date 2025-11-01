import express from "express"
import authRouter from "./auth.routes.js"
import appRouter from "./app.routes.js"

const router = express.Router()

router.use("/api/auth", authRouter)
router.use("/api/app", appRouter)

router.get("/health", (req, res) => {
    res.status(200).json({ status: "UP", uptime: process.uptime() })
})

export default router