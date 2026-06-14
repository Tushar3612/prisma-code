import { ValidationChain,param } from "express-validator";

export const validatorProducts:ValidationChain[] = [

]

export const paramsValidation: ValidationChain[] = [
    // Add your validation rules for route parameters here
    param("id").isInt().withMessage("Invalid product ID")
];