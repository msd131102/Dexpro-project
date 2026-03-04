const Application = require('../models/Application');

// Submit a new application
exports.submitApplication = async (req, res) => {
  try {
    const { name, email, company, revenue, challenge, timeline } = req.body;

    // Create new application
    const application = new Application({
      name,
      email,
      company,
      revenue,
      challenge,
      timeline
    });

    // Save to database
    await application.save();

    res.status(201).json({
      message: 'Application submitted successfully',
      application: {
        id: application._id,
        name: application.name,
        email: application.email,
        company: application.company,
        createdAt: application.createdAt
      }
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({
      message: 'Error submitting application',
      error: error.message
    });
  }
};

// Get all applications (for admin use)
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      message: 'Applications retrieved successfully',
      count: applications.length,
      applications
    });
  } catch (error) {
    console.error('Error retrieving applications:', error);
    res.status(500).json({
      message: 'Error retrieving applications',
      error: error.message
    });
  }
};

// Get a single application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    
    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    res.status(200).json({
      message: 'Application retrieved successfully',
      application
    });
  } catch (error) {
    console.error('Error retrieving application:', error);
    res.status(500).json({
      message: 'Error retrieving application',
      error: error.message
    });
  }
};
