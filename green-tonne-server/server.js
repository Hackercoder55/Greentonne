import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';

// --- Route Imports ---
import userRoutes from './routes/userRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js'; // NEW: Import upload routes

// --- Middleware Imports ---
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// --- Basic Server Configuration ---
dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors({ origin: 'http://localhost:5173', credentials: true })); 
app.use(express.json());
app.use(cookieParser());

// --- API Routes ---
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the GreenTonne API!' });
});

app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes); // NEW: Use upload routes

// --- Custom Error Handling Middleware ---
app.use(notFound);
app.use(errorHandler);

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});