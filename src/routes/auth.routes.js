import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import validate from "../core/middleware/validate.middleware.js";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";

const router = express.Router();

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register new business and owner account
 * @access  Public
 */
router.post(
    "/register",
    validate(registerValidator),
    register
);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login with email and password
 * @access  Public
 */
router.post(
    "/login",
    validate(loginValidator),
    login
);

export default router;