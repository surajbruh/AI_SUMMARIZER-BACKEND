import { body, param } from "express-validator";

export const createSummaryValidator = [
    body("text")
        .trim()
        .notEmpty().withMessage("Text is required"),
    body("length")
        .trim()
        .notEmpty().withMessage("Length is required")
        .isIn(["short", "medium", "long"]).withMessage("Invalid length"),
]

export const summaryIdValidator = [
    param("id")
        .trim()
        .notEmpty().withMessage("Summary ID is required")
        .isMongoId().withMessage("Invalid summary ID"),
]   