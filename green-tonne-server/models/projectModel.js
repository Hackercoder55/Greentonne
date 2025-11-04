import mongoose from 'mongoose';

const projectSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    creditsAvailable: {
      type: Number,
      required: true,
      default: 0,
    },
    // NEW: Added creditsSold to the model
    creditsSold: {
      type: Number,
      required: true,
      default: 0,
    },
    pricePerCredit: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'Live', 'Rejected'], // Removed 'Completed' as it's less clear
      default: 'Pending',
    },
    // NEW: Array to store verification documents
    documents: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model('Project', projectSchema);

export default Project;