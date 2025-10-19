// utils/sendEmail.js
const nodemailer = require('nodemailer');
const { getInquiryEmailTemplate } = require('../template/getInquiryEmailTemplate');
const { getAutoReplyTemplate } = require('../template/getAutoReplyTemplate');

const sendEmail = async (inquiryData) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail', // You can use other services like outlook, yahoo, etc.
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS  // Your email password or app password
      }
    });

    // Verify transporter connection
    await transporter.verify();

    // Email to school
    const schoolMailOptions = {
      from: `"Heritage School Website" <${process.env.EMAIL_USER}>`,
      to: process.env.SCHOOL_EMAIL || process.env.EMAIL_USER,
      subject: `New Admission Inquiry - ${inquiryData.parentName}`,
      html: getInquiryEmailTemplate(inquiryData),
      replyTo: inquiryData.email
    };


    // Auto-reply to parent
    const parentMailOptions = {
      from: `"Heritage English Medium School" <${process.env.EMAIL_USER}>`,
      to: inquiryData.email,
      subject: 'Thank you for your inquiry - Heritage English Medium School',
      html: getAutoReplyTemplate(inquiryData)
    };

    // Send both emails
    const [schoolEmail, parentEmail] = await Promise.all([
      transporter.sendMail(schoolMailOptions),
      transporter.sendMail(parentMailOptions)
    ]);

    console.log('School email sent:', schoolEmail.messageId);
    console.log('Parent auto-reply sent:', parentEmail.messageId);

    // Send email
    // await transporter.sendMail(schoolMailOptions);
    // console.log('Email sent successfully');

    return {
      success: true,
      schoolEmailId: schoolEmail.messageId,
      parentEmailId: parentEmail.messageId
    };

  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error(`Email could not be sent: ${error.message}`);
  }
};

module.exports = sendEmail;