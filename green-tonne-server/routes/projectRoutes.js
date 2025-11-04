import express from 'express';
import { 
    getProjects, 
    getProjectById,
    createProject,
    getMyProjects,
    getPendingProjects,
    approveProject,
    getAllProjectsAdmin, // NEW
    updateProjectStatusAdmin // NEW
} from '../controllers/projectController.js';

import { protect, owner, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- General & Owner Routes ---
router.route('/').get(getProjects).post(protect, owner, createProject); 
router.route('/myprojects').get(protect, owner, getMyProjects);

// --- ADMIN ROUTES ---
// These specific text-based routes must come before any dynamic '/:id' route
router.route('/pending').get(protect, admin, getPendingProjects);
router.route('/all').get(protect, admin, getAllProjectsAdmin); // NEW: Get all projects

router.route('/:id/approve').put(protect, admin, approveProject);
router.route('/:id/status').put(protect, admin, updateProjectStatusAdmin); // NEW: Flexibly update status

// --- Dynamic Route (must be last) ---
router.route('/:id').get(getProjectById); 


export default router;