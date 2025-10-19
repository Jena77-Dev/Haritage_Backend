// Email template for school
const getInquiryEmailTemplate = (data) => {
  const currentDate = new Date().toLocaleString('en-IN', { 
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #0056e0; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: #f8f9fa; padding: 30px; border: 1px solid #ddd; }
        .field { margin-bottom: 15px; padding: 10px; background: white; border-radius: 4px; }
        .label { font-weight: bold; color: #0056e0; }
        .message-box { background-color: #e8f4f8; padding: 15px; border-left: 4px solid #0056e0; margin-top: 20px; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>New Admission Inquiry</h2>
          <p>Heritage English Medium School</p>
        </div>
        <div class="content">
          <div class="field">
            <span class="label">Parent/Guardian Name:</span> ${data.parentName}
          </div>
          <div class="field">
            <span class="label">Student Name:</span> ${data.studentName}
          </div>
          <div class="field">
            <span class="label">Phone Number:</span> ${data.phoneNumber}
          </div>
          <div class="field">
            <span class="label">Email:</span> ${data.email}
          </div>
          <div class="field">
            <span class="label">Grade/Class:</span> ${data.grade.toUpperCase()}
          </div>
          <div class="message-box">
            <p class="label">Message:</p>
            <p>${data.message.replace(/\n/g, '<br>')}</p>
          </div>
          <div class="footer">
            <p>Received on: ${currentDate}</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = { getInquiryEmailTemplate };