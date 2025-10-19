// Auto-reply template for parents
const getAutoReplyTemplate = (data) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #0056e0; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { padding: 30px; background-color: #f8f9fa; border: 1px solid #ddd; }
        .greeting { font-size: 20px; color: #0056e0; margin-bottom: 20px; }
        .info-box { background-color: #e8f4f8; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; padding: 20px; background-color: #333; color: white; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Thank You for Your Inquiry</h2>
          <p>Heritage English Medium School, Murbar</p>
        </div>
        <div class="content">
          <p class="greeting">Dear ${data.parentName},</p>
          <p>Thank you for your interest in Heritage English Medium School. We have received your inquiry for <strong>${data.studentName}</strong> for admission to <strong>${data.grade.toUpperCase()}</strong>.</p>
          
          <div class="info-box">
            <h3>What happens next?</h3>
            <ul>
              <li>Our admissions team will review your inquiry</li>
              <li>We will contact you within 24-48 hours</li>
              <li>You may be invited for a campus visit</li>
            </ul>
          </div>
          
          <p>If you have any urgent queries, please feel free to contact us:</p>
          <p>📞 Phone: +91 8327712278<br>
          ✉️ Email: admissions@heritageems.edu</p>
          
          <p>We look forward to welcoming you to our school community!</p>
          
          <p>Best regards,<br>
          <strong>Admissions Team</strong><br>
          Heritage English Medium School</p>
        </div>
        <div class="footer">
          <p>© 2024 Heritage English Medium School. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = {getAutoReplyTemplate}; 