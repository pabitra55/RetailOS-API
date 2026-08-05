import Joi from "joi";

export const createOwnerSchema = Joi.object({

    firstName: Joi.string()
        .required(),

    lastName: Joi.string()
        .allow(""),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .required(),

    phoneNumber: Joi.string()
        .required()

});