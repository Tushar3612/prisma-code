import { ValidationChain,body } from "express-validator";

export const validateUserInput:ValidationChain[] = [
    body("email").isEmail().withMessage("Invalid email format"),
    body("name").notEmpty().withMessage("Name is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("avatar").optional().isURL().withMessage("Invalid avatar URL"),
]


export const loginValidator:ValidationChain[] = [
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
]

export const refreshTokenValidator:ValidationChain[] = [
    body("refresh_token").notEmpty().withMessage("Refresh token is required"),
]