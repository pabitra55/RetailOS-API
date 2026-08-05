import ApiError from "../utils/api-error.js";


const validate = (schema) => {

    return (req, res, next) => {

        const {
            error,
            value
        } = schema.validate(
            req.body,
            {
                abortEarly: false,
                stripUnknown: true
            }
        );


        if (error) {

            const errors = error.details.map(
                detail => detail.message
            );


            return next(
                new ApiError(
                    400,
                    "Validation failed",
                    errors
                )
            );

        }


        // Replace body with validated data
        req.body = value;


        next();

    };

};


export default validate;