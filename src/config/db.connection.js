import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const { DATA_BASE_URL } = process.env;

// if (!DATA_BASE_URL) {
//     console.error('❌ DATA_BASE_URL is not defined. Make sure your .env file contains DATA_BASE_URL.');
//     process.exit(1);
// }

const createConnection = async () => {
    try {
        const connection = await mongoose.connect(DATA_BASE_URL);
        if (connection) {
            console.log('✅ MongoDB Connected Successfully');
        }
    } catch (error) {
        console.error('❌ MongoDB Connection Failed');
        console.error(error.message);

        process.exit(1);
    }
}

export default createConnection;