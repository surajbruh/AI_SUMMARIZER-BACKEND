import express from "express"
import authenticateToken from "../middlewares/auth.middleware.js"
import { createSummary, getSummaries, getSummary } from "../controllers/app.controllers.js"
import { createSummaryValidator, getSummaryValidator } from "../validators/app.validators.js"
import handleValidation from "../middlewares/validation.js"

const appRouter = express.Router()

appRouter.use(authenticateToken)

appRouter.route("/summaries")
    .post(createSummaryValidator, handleValidation, createSummary)
    .get(getSummaries)

appRouter.route("/summaries/:id")
    .get(getSummaryValidator, handleValidation, getSummary)
    .put(async (req, res) => {

    })
    .delete(async (req, res) => {

    })

export default appRouter