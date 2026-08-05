import { register as registerService, login as loginService } from "../services/auth.service.js";
import ApiResponse from "../core/utils/response.js";

export const register = async (req, res, next) => {
    try {
        const result = await registerService(req.body);

        return ApiResponse.created(
            res,
            "Business registered successfully",
            result
        );
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const result = await loginService(req.body);

        return ApiResponse.success(
            res,
            "Login successful",
            result
        );
    } catch (error) {
        next(error);
    }
};


