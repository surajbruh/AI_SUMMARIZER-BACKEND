import express from "express"
import authenticateToken from "../middlewares/auth.middleware.js"
import { createSummary, deleteSummary, getSummaries, getSummary } from "../controllers/app.controllers.js"
import { createSummaryValidator, summaryIdValidator } from "../validators/app.validators.js"
import handleValidation from "../middlewares/validation.js"

const appRouter = express.Router()

appRouter.use(authenticateToken)

appRouter.route("/summaries")
    .post(createSummaryValidator, handleValidation, createSummary)
    .get(getSummaries)

appRouter.route("/summaries/:id")
    .get(summaryIdValidator, handleValidation, getSummary)
    .delete(summaryIdValidator, handleValidation, deleteSummary)

export default appRouter