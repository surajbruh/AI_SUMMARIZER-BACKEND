import "dotenv/config"
import jwt from "jsonwebtoken"

const authenticateToken = async (req, res, next) => {
    try {
        const token = req.cookies?.userToken
        if (!token) return res.status(401).json({ message: "Access token required" })

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        if (!decodedToken) return res.status(401).json({ message: "Unauthroized" })

        req.user = decodedToken
        next()
    } catch (error) {
        console.error("AUTHENTICATE_TOKEN MIDDLEWARE ERROR", error)
        return res.status(500).json("Something went wrong")
    }
}
export default authenticateToken