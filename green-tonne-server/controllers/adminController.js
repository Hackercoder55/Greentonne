import asyncHandler from 'express-async-handler';
import Project from '../models/projectModel.js';
import User from '../models/userModel.js';
import Order from '../models/orderModel.js';
import { Parser } from 'json2csv'; // NEW: Import the json2csv parser

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const pendingProjects = await Project.countDocuments({ status: 'Pending' });
    const liveProjects = await Project.countDocuments({ status: 'Live' });

    const orders = await Order.find({});
    const totalCreditsTraded = orders.reduce((acc, order) => acc + order.creditsBought, 0);
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    res.json({
        totalUsers,
        totalProjects,
        pendingProjects,
        liveProjects,
        totalCreditsTraded,
        totalRevenue,
    });
});

// NEW FUNCTION
// @desc    Export a CSV report of all projects
// @route   GET /api/admin/reports/projects
// @access  Private/Admin
const exportProjectsReport = asyncHandler(async (req, res) => {
    try {
        const projects = await Project.find({}).populate('user', 'name email').lean();

        const fields = [
            { label: 'Project ID', value: '_id' },
            { label: 'Title', value: 'title' },
            { label: 'Owner Name', value: 'user.name' },
            { label: 'Owner Email', value: 'user.email' },
            { label: 'Status', value: 'status' },
            { label: 'Category', value: 'category' },
            { label: 'Credits Available', value: 'creditsAvailable' },
            { label: 'Credits Sold', value: 'creditsSold' },
            { label: 'Price Per Credit', value: 'pricePerCredit' },
            { label: 'Date Created', value: 'createdAt' },
        ];
        
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(projects);

        res.header('Content-Type', 'text/csv');
        res.attachment('projects-report.csv');
        res.send(csv);

    } catch (err) {
        res.status(500);
        throw new Error('Could not generate report');
    }
});

export { getDashboardStats, exportProjectsReport };