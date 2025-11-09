import Summary from "../models/summary.model.js"
import { redisSafe } from "../utils/redisSafe.js"
import summarizeText from "../services/summarizeService.js"

export const createSummary = async (req, res) => {
    try {
        const { text, length } = req.body
        const { _id: userId } = req.user
        const cacheKey = `user:${userId}:summaries`

        const response = await summarizeText(text, length)

        const newSummary = await Summary.create({
            originalText: text,
            summarizedText: response,
            summaryLength: length,
            user: userId
        })

        await redisSafe.del(cacheKey) // Delete stale cached data

        res.status(201).json({
            message: "Summary created successfully",
            summary: newSummary
        })
    } catch (error) {
        console.error("CREATE SUMMARY CONTROLLER ERROR", error)
        return res.status(500).json({ message: "Something went wrong" })
    }
}

export const getSummaries = async (req, res) => {
    try {
        const { _id } = req.user
        const cacheKey = `user:${_id}:summaries`

        const cachedSummaries = await redisSafe.get(cacheKey) // Fetch saved cached data
        if (cachedSummaries) {
            console.log("cached")
            return res.status(200).json({
                message: "Fetched cachedSummaries",
                summaries: JSON.parse(cachedSummaries)
            })
        }

        const summaries = await Summary.find({ user: _id })
            .lean()
            .sort({ updatedAt: -1 })

        await redisSafe.setEx(cacheKey, 300, JSON.stringify(summaries)) // Set cache with 5min validity
        console.log("fresh")
        res.status(200).json({
            message: "Summaries fetched successfully",
            summaries
        })
    } catch (error) {
        console.error("GET SUMMARIES CONTROLLER ERROR", error)
        return res.status(500).json({ message: "Something went wrong" })
    }
}

export const getSummary = async (req, res) => {
    try {
        const { id: summaryId } = req.params
        const { _id: userId } = req.user

        const summary = await Summary.findOne({ _id: summaryId, user: userId }).lean()
        if (!summary) return res.status(404).json({ message: "Summary not found" })

        res.status(200).json({
            message: "Summary fetched successfully",
            summary
        })
    } catch (error) {
        console.error("GET SUMMARY CONTROLLER ERROR", error)
        return res.status(500).json({ message: "Something went wrong" })
    }
}

export const deleteSummary = async (req, res) => {
    try {
        const { id: summaryId } = req.params
        const { _id: userId } = req.user
        const cacheKey = `user:${userId}:summaries`

        const summary = await Summary.findOneAndDelete({ _id: summaryId, user: userId }).lean()
        if (!summary) return res.status(404).json({ message: "Summary not found" })

        await redisSafe.del(cacheKey) // Delete stale cached data

        res.status(200).json({
            message: "Summary deleted successfully",
            deletedSummary: summary
        })
    } catch (error) {
        console.error("DELETE SUMMARY CONTROLLER ERROR", error)
        return res.status(500).json({ message: "Something went wrong" })
    }
}