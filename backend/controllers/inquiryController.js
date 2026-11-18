import Inquiry from '../models/Inquiry.js';
import mongoose from 'mongoose';

// @desc    Create a new sponsorship inquiry
// @route   POST /api/inquiries
// @access  Public
export const createInquiry = async (req, res) => {
  try {
    const { fullName, brandName, email, phone, package: selectedPackage, message } = req.body;

    // Field presence validation
    if (!fullName || !brandName || !email || !phone || !selectedPackage || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required. Please fill in all details.',
        missingFields: {
          fullName: !fullName,
          brandName: !brandName,
          email: !email,
          phone: !phone,
          package: !selectedPackage,
          message: !message
        }
      });
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Phone validation
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 7) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid phone number (at least 7 digits).'
      });
    }

    // Check if database is connected
    const isDbConnected = mongoose.connection.readyState === 1;

    if (!isDbConnected) {
      console.warn('[Inquiry Controller] MongoDB not currently connected. Checking buffer or returning friendly message.');
      // Attempt to save (Mongoose buffers by default for timeout window)
    }

    const newInquiry = await Inquiry.create({
      fullName: fullName.trim(),
      brandName: brandName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      package: selectedPackage,
      message: message.trim(),
      status: 'New',
      source: 'Website Sponsorship Form'
    });

    console.log(`[Inquiry Success] Received inquiry from ${newInquiry.fullName} (${newInquiry.brandName}) for ${newInquiry.package}`);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your sponsorship inquiry has been received. Lalit Parghi and the Unscripted team will connect with you within 24 hours.',
      inquiryId: newInquiry._id,
      data: {
        id: newInquiry._id,
        fullName: newInquiry.fullName,
        brandName: newInquiry.brandName,
        package: newInquiry.package,
        createdAt: newInquiry.createdAt
      }
    });
  } catch (error) {
    console.error('[Create Inquiry Error]:', error);

    // Mongoose validation error handling
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join('. '),
        errors: error.errors
      });
    }

    // Database connection or timeout error
    if (error.name === 'MongooseServerSelectionError' || error.message.includes('buffering timed out')) {
      return res.status(503).json({
        success: false,
        message: 'Database is currently offline or unreachable. Please try again or reach out directly on WhatsApp (+91 81411 12088).'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while processing your inquiry. Please try again later or reach out via WhatsApp.'
    });
  }
};

// @desc    Get all inquiries (for MongoDB Compass verification / inspection)
// @route   GET /api/inquiries
// @access  Public
export const getInquiries = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (!isDbConnected) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB database is not currently connected.'
      });
    }

    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(50);
    return res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });
  } catch (error) {
    console.error('[Get Inquiries Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve inquiries.'
    });
  }
};

// @desc    Health check & DB status
// @route   GET /api/health
// @access  Public
export const getHealth = async (req, res) => {
  const dbStates = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting'
  };

  const status = mongoose.connection.readyState;

  res.status(200).json({
    status: 'ok',
    brand: 'Unscripted by Lalit',
    database: {
      status: dbStates[status] || 'Unknown',
      readyState: status,
      host: mongoose.connection.host || 'None',
      name: mongoose.connection.name || 'unscripted_db'
    },
    timestamp: new Date().toISOString()
  });
};
