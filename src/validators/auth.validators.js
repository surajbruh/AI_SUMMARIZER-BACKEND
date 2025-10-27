import { body } from "express-validator";

export const signupValidator = [
    // username: 3–20 chars, letters/numbers/underscore only
    body("username")
        .trim()
        .notEmpty().withMessage("Username is required")
        .isLength({ min: 3, max: 20 }).withMessage("Username must be 3–20 characters")
        .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can contain letters, numbers, and underscores only"),

    // email: valid + normalized
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Valid email is required")
        .normalizeEmail(),

    // password: strong (customize to taste)
    body("password")
        .trim()
        .notEmpty().withMessage("Password is required")
        .isStrongPassword({
            minLength: 8,
            minUppercase: 0,
            minLowercase: 0,
            minNumbers: 0,
            minSymbols: 0,
        }).withMessage("Password must be 8+ chars"),
];

export const loginValidator = [
    body("username")
        .trim()
        .notEmpty().withMessage("Username is required"),

    body("password")
        .trim()
        .notEmpty().withMessage("Password is required"),
];