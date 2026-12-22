
import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
    }

    next();
};

const registerValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long"),

    validate
];

const loginValidation = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required"),

    validate
];

const createTodoValidation = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Todo title is required"),

    body("description")
        .optional()
        .isString()
        .withMessage("Description must be a string"),

    body("taskDate")
        .optional({ nullable: true })
        .isISO8601()
        .withMessage("Please provide a valid task date"),

    validate
];

const updateTodoValidation = [
    body("title")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Todo title cannot be empty"),

    body("description")
        .optional()
        .isString()
        .withMessage("Description must be a string"),

    body("completed")
        .optional()
        .isBoolean()
        .withMessage("Completed must be true or false"),

    body("taskDate")
        .optional({ nullable: true })
        .isISO8601()
        .withMessage("Please provide a valid task date"),

    validate
];

export {
    validate,
    registerValidation,
    loginValidation,
    createTodoValidation,
    updateTodoValidation
};
