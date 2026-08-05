import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "RetailsOS API",
            version: "1.0.0",
            description: "RetailOS REST API Documentation"
        },
        servers: [
            {
                url: "http://localhost:5000/api/v1",
                description: "Development Server"
            }
        ]
    },
    apis: [
        "./src/swagger/**/*.js",
        "./src/routes/**/*.js"
    ]
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;