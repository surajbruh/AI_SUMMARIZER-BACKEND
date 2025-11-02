import { validationResult } from "express-validator";

const handleValidation = (req, res, next) => {
    const errors = validationResult(req);
    console.log(req.body)
    if (!errors.isEmpty()) {
        let formattedErrors = {}
        errors.array().map(err => {
            formattedErrors[err.path] = err.msg
        })
        console.log(formattedErrors)
        return res.status(400).json({
            message: "Validation failed",
            errors: formattedErrors
        });
    }
    next();
};

export default handleValidation;