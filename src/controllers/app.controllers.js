import summarizeText from "../services/summarizeService.js"
import Summary from "../models/summary.model.js"

export const createSummary = async (req, res) => {
    try {
        const { text, length } = req.body
        const { id } = req.user

        const response = await summarizeText(text, length)

        const newSummary = await Summary.create({
            originalText: text,
            summarizedText: response,
            summaryLength: length,
            user: id
        })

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
        const { id } = req.user
        const summaries = await Summary.find({ user: id })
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
        const { id } = req.params
        const { id: userId } = req.user

        const summary = await Summary.findOne({ _id: id, user: userId })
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
        const { id } = req.params
        const { id: userId } = req.user

        const summary = await Summary.findOneAndDelete({ _id: id, user: userId })
        if (!summary) return res.status(404).json({ message: "Summary not found" })

        res.status(200).json({
            message: "Summary deleted successfully",
            deletedSummary: summary
        })
    } catch (error) {
        console.error("GET SUMMARY CONTROLLER ERROR", error)
        return res.status(500).json({ message: "Something went wrong" })
    }
}