import express from 'express';
import upload from '../config/cloudinary.js';
import { protect, owner } from '../middleware/authMiddleware.js';

const router = express.Router();

// Route for uploading a single cover image
router.post('/', protect, owner, upload.single('file'), (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded');
  }
  res.status(200).send({
    message: 'File uploaded successfully',
    url: req.file.path,
  });
});

// NEW: Route for uploading multiple documents (up to 5 at a time)
router.post('/documents', protect, owner, upload.array('files', 5), (req, res) => {
    if (!req.files || req.files.length === 0) {
        res.status(400);
        throw new Error('No files uploaded');
    }

    // Map through the uploaded files to create an array of objects with name and url
    const uploadedDocuments = req.files.map(file => ({
        name: file.originalname,
        url: file.path,
    }));

    res.status(200).send({
        message: 'Documents uploaded successfully',
        documents: uploadedDocuments,
    });
});

export default router;