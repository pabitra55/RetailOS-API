import { json } from "body-parser";

class ApiResponse {
    static success(res, message, data = null, statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            message: message,
            data
        });
    }

    static created(res, message, data = null) {
        return res.status(201).json({
            success: true,
            message: message,
            data
        });
    }

}


export default ApiResponse;