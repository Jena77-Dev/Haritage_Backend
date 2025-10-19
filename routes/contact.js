const express = require('express');
const router = express.Router();
const { sendInquiry } = require('../controller/sendInquiry');


// Public routes
// router.post('/inquiry', validateInquiry, sendInquiry);
router.post('/inquiry', sendInquiry);

// Admin routes (protect with authentication middleware)
// router.get('/inquiries', getAllInquiries);
// router.get('/inquiry/:id', getInquiryById);

module.exports = router;