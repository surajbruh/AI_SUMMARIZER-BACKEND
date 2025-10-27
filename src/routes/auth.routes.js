import express from "express"
import { login, signup } from "../controllers/auth.controllers.js"
import { signupValidator, loginValidator } from "../validators/auth.validators.js"
import handleValidation from "../middlewares/validation.js"

const authRouter = express.Router()

authRouter.post("/signup", signupValidator, handleValidation, signup)
authRouter.post("/login", loginValidator, handleValidation, login)

export default authRouter