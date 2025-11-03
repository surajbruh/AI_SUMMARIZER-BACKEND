import { User } from "../models/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { cookieOptions } from "../utils/utils.js"

export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body

        // Verifies if the user already exists
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        }).lean()

        if (existingUser) return res.status(400).json({ message: "User already exists" })

        // hashes user password before storing
        const hashedPassword = await bcrypt.hash(password, 10)

        // Creates new user 
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword
        })
        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        })
    } catch (error) {
        console.error("SIGNUP CONTROLLER ERROR", error.message)
        return res.status(500).json("Something went wrong")
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body

        const user = await User.findOne({ username }).select("+password")
        if (!user) return res.status(401).json({ message: "Username or password is incorrect" })

        // Verifies user's password
        const isPassword = await bcrypt.compare(password, user.password)
        if (!isPassword) return res.status(401).json({ message: "Username or password is incorrect" })

        // creates user session token
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" })

        // saves token on the client side
        res.cookie("userToken", token, cookieOptions)

        res.status(200).json({
            message: "User logged-in successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                // token
            }
        })
    } catch (error) {
        console.error("LOGIN CONTROLLER ERROR", error)
        return res.status(500).json("Something went wrong")
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("userToken", cookieOptions)

        res.status(200).json({
            message: "User logged out successfully",
        })
    } catch (error) {
        console.error("LOGOUT CONTROLLER ERROR", error)
        return res.status(500).json("Something went wrong")
    }
}

export const verify = async (req, res) => {
    try {
        const { id } = req.user
        if (!id) return res.status(401).json({ message: "Unauthorized" })

        const user = await User.findById(id).lean()
        if (!user) return res.status(401).json({ message: "Unauthorized" })

        res.status(200).json({
            message: "Authorized user",
            user
        })
    } catch (error) {
        console.error("VERIFY CONTROLLER ERROR", error)
        return res.status(500).json("Something went wrong")
    }
}