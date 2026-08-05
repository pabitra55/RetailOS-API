// import dotenv from 'dotenv';
// dotenv.config();

import app from "./server.js";
import createConnection from "./config/db.connection.js";

const PORT = process.env.PORT || 5000;

// Connect MONGODB

await createConnection();

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});