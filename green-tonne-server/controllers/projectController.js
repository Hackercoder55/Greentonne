import asyncHandler from 'express-async-handler';
import Project from '../models/projectModel.js';

// @desc    Fetch all live projects
// @route   GET /api/projects
// @access  Public
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: 'Live' });
  res.json(projects);
});

// @desc    Fetch single project by ID
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    res.json(project);
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Owner
const createProject = asyncHandler(async (req, res) => {
    // NEW: Destructure 'documents' from the request body
    const { title, description, category, creditsAvailable, pricePerCredit, image, documents } = req.body;

    const project = new Project({
        user: req.user._id,
        title,
        description,
        category,
        image,
        creditsAvailable,
        pricePerCredit,
        creditsSold: 0, // Initialize creditsSold
        status: 'Pending',
        documents: documents || [], // NEW: Save the documents array
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
});

// @desc    Get logged in user's projects
// @route   GET /api/projects/myprojects
// @access  Private/Owner
const getMyProjects = asyncHandler(async (req, res) => {
    const projects = await Project.find({ user: req.user._id });
    res.json(projects);
});


// --- ADMIN FUNCTIONS ---

// @desc    Get all pending projects
// @route   GET /api/projects/pending
// @access  Private/Admin
const getPendingProjects = asyncHandler(async (req, res) => {
    const projects = await Project.find({ status: 'Pending' }).populate('user', 'name email');
    res.json(projects);
});

// @desc    Approve a project
// @route   PUT /api/projects/:id/approve
// @access  Private/Admin
const approveProject = asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (project) {
        project.status = 'Live';
        const updatedProject = await project.save();
        res.json(updatedProject);
    } else {
        res.status(404);
        throw new Error('Project not found');
    }
});

// @desc    Get all projects (admin)
// @route   GET /api/projects/all
// @access  Private/Admin
const getAllProjectsAdmin = asyncHandler(async (req, res) => {
    const projects = await Project.find({}).populate('user', 'name');
    res.json(projects);
});

// @desc    Update a project's status (admin)
// @route   PUT /api/projects/:id/status
// @access  Private/Admin
const updateProjectStatusAdmin = asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);
    const { status } = req.body;

    if (project) {
        if (status && ['Live', 'Pending', 'Rejected'].includes(status)) {
            project.status = status;
            const updatedProject = await project.save();
            res.json(updatedProject);
        } else {
            res.status(400);
            throw new Error('Invalid status provided');
        }
    } else {
        res.status(404);
        throw new Error('Project not found');
    }
});


export {
  getProjects,
  getProjectById,
  createProject,
  getMyProjects,
  getPendingProjects,
  approveProject,
  getAllProjectsAdmin,
  updateProjectStatusAdmin,
};