import express from 'express';
const router = express.Router();
import { getDashboardStats, exportProjectsReport } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// @route   GET /api/admin/stats
router.route('/stats').get(protect, admin, getDashboardStats);

// NEW: Route for downloading the projects report
// @route   GET /api/admin/reports/projects
router.route('/reports/projects').get(protect, admin, exportProjectsReport);

export default router;