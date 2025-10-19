const { validationResult } = require('express-validator');
const sendEmail  = require('../utils/sendEmail');

const sendInquiry = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Extract data from request body
    const { parentName, studentName, phoneNumber, grade, email, message } = req.body;

    // Prepare inquiry data
    const inquiryData = {
      parentName,
      studentName,
      phoneNumber,
      grade,
      email,
      message,
      submittedAt: new Date()
    };

    // Optional: Save to database before sending email
    // const savedInquiry = await Inquiry.create(inquiryData);

    // Send emails
    const emailResult = await sendEmail(inquiryData);

    // Optional: Update inquiry status in database
    // await Inquiry.findByIdAndUpdate(savedInquiry._id, { 
    //   emailSent: true, 
    //   emailSentAt: new Date() 
    // });

    // Send success response
    res.status(200).json({
      success: true,
      message: 'Your inquiry has been submitted successfully! We will contact you soon.',
      data: {
        inquiryId: Date.now().toString(), // Generate proper ID if using database
        submittedAt: inquiryData.submittedAt,
        emailSent: emailResult.success
      }
    });

  } catch (error) {
    console.error('Error in sendInquiry controller:', error);

    // Send error response
    res.status(500).json({
      success: false,
      message: 'Failed to submit inquiry. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Optional: Get all inquiries (if storing in database)
const getAllInquiries = async (req, res) => {
  try {
    // const inquiries = await Inquiry.find().sort({ submittedAt: -1 });
    
    res.status(200).json({
      success: true,
      message: 'Inquiries fetched successfully',
      data: [] // Replace with actual data
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch inquiries',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Optional: Get single inquiry
const getInquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    // const inquiry = await Inquiry.findById(id);
    
    // if (!inquiry) {
    //   return res.status(404).json({
    //     success: false,
    //     message: 'Inquiry not found'
    //   });
    // }
    
    res.status(200).json({
      success: true,
      message: 'Inquiry fetched successfully',
      data: {} // Replace with actual data
    });
  } catch (error) {
    console.error('Error fetching inquiry:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch inquiry',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = { sendInquiry, getAllInquiries, getInquiryById };