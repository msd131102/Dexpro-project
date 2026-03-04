const express = require('express');
const router = express.Router();
const { 
  submitApplication, 
  getAllApplications, 
  getApplicationById 
} = require('../controllers/applicationController');

// POST /api/applications - Submit a new application
router.post('/', submitApplication);

// GET /api/applications - Get all applications (admin)
router.get('/', getAllApplications);

// GET /api/applications/:id - Get a single application by ID (admin)
router.get('/:id', getApplicationById);

module.exports = router;
