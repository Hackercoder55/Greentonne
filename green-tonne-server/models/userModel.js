import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // We need this library for encryption

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ['buyer', 'owner', 'admin'], default: 'buyer' },
  },
  {
    timestamps: true,
  }
);

// This is the new, crucial part.
// Before any user document is saved, this function will run.
userSchema.pre('save', async function (next) {
  // If the password hasn't been changed, skip this.
  if (!this.isModified('password')) {
    next();
  }
  // If the password is new or changed, encrypt it.
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// This new method will help us check passwords during login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model('User', userSchema);
export default User;

