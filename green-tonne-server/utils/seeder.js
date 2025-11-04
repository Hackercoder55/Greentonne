import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/userModel.js';

dotenv.config();
await connectDB();

const importData = async () => {
  try {
    // Clear any existing users to start fresh
    await User.deleteMany();

    // Create the admin user with a plain text password
    // The pre-save hook in userModel.js will handle the hashing!
    const adminUser = {
      name: 'Santosh Admin',
      email: 'admin@greentonne.com',
      password: 'admin123',
      role: 'admin',
    };

    await User.create(adminUser);

    console.log('Admin user created successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();

