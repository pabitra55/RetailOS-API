import Joi from "joi";
import { BUSINESS_TYPES } from "../constants/businessTypes.js";

export const registerValidator = Joi.object({
    businessName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Business name is required",
            "string.min": "Business name must be at least 2 characters"
        }),

    businessType: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Business type is required"
        }),

    businessEmail: Joi.string()
        .email()
        .allow("", null)
        .optional(),

    businessPhone: Joi.string()
        .allow("", null)
        .optional(),

    country: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Country is required"
        }),

    currency: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Currency is required"
        }),

    timezone: Joi.string()
        .trim()
        .allow("", null)
        .optional(),

    firstName: Joi.string()
        .trim()
        .allow("", null)
        .optional(),

    lastName: Joi.string()
        .trim()
        .allow("", null)
        .optional(),

    ownerEmail: Joi.string()
        .email()
        .allow("", null)
        .optional(),

    mobileNumber: Joi.string()
        .allow("", null)
        .optional(),

    password: Joi.string()
        .min(8)
        .allow("", null)
        .optional(),

    confirmPassword: Joi.string()
        .allow("", null)
        .optional(),

    acceptTerms: Joi.boolean()
        .optional(),

    taxSettings: Joi.object({
        gstEnabled: Joi.boolean().default(false),
        gstNumber: Joi.string().allow("", null).optional()
    }).optional(),

    owner: Joi.object({
        firstName: Joi.string().trim().required(),
        lastName: Joi.string().trim().allow("", null).optional(),
        email: Joi.string().email().required(),
        password: Joi.string().min(8).required(),
        phoneNumber: Joi.string().allow("", null).optional()
    }).optional()
}).or("owner", "ownerEmail");

export const loginValidator = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Please provide a valid email address"
        }),

    password: Joi.string()
        .required()
        .messages({
            "string.empty": "Password is required"
        })
});