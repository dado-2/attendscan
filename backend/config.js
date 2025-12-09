import dotenv from 'dotenv';
dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/attendscan';
const port = process.env.PORT || 5002;
const jwtSecret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export { mongoUri, port, jwtSecret };
