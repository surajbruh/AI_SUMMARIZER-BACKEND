import express from "express"
import { login, logout, signup, verify } from "../controllers/auth.controllers.js"
import { signupValidator, loginValidator } from "../validators/auth.validators.js"
import handleValidation from "../middlewares/validation.js"
import authenticateToken from "../middlewares/auth.middleware.js"

const authRouter = express.Router()

authRouter.post("/signup", signupValidator, handleValidation, signup)
authRouter.post("/login", loginValidator, handleValidation, login)
authRouter.post("/logout", authenticateToken, logout)
authRouter.get("/verify", authenticateToken, verify)

export default authRouter