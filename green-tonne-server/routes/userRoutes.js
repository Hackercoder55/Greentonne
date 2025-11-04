import express from 'express';
import { registerUser, loginUser } from '../controllers/userController.js'; // Import loginUser

const router = express.Router();

// This line tells the server that when it receives a POST request to '/register',
// it should run the 'registerUser' function.
router.post('/register', registerUser);

// This is the new line. It tells the server that when it receives a POST request to '/login',
// it should run the 'loginUser' function.
router.post('/login', loginUser);

export default router;

