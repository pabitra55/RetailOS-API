import express, { response } from "express";
import cors from 'cors';
import helmet from 'helmet';
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import authRoutes from "./routes/auth.routes.js";

import errorMiddleware from "./core/middleware/error.middleware.js";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'RetailOS API is running...'
    })
});

app.use(
    "/api/v1/auth",
    authRoutes
);

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// Global Error Handler
app.use(errorMiddleware);


export default app;