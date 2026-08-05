import joi from "joi";

const businessSchema = joi.object({
    businessName: joi.string()
        .trim()
        .min(3)
        .max(100)
        .required(),
    businessType: joi.string().required(),
    email: joi.string().email().required(),
    phoneNumber: joi.string().min(10).max(15).required(),
    country: joi.string().required(),
    currency: joi.string().required()
});

export default businessSchema;