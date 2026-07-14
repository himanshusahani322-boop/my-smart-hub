const nodemailer = require("nodemailer");

// Create email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send quote request email to admin
 * @param {Object} quoteData - Quote request data
 * @returns {Promise<Object>} - Email response
 */
async function sendQuoteEmail(quoteData) {
  try {
    const {
      fullName,
      email,
      phone,
      whatsappNumber,
      category,
      projectTitle,
      projectDescription,
      budgetRange,
      deadline,
    } = quoteData;

    // HTML Email template
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; color: white; border-radius: 5px 5px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">📋 New Quote Request</h1>
          <p style="margin: 5px 0 0 0; font-size: 14px;">Smart Hub Project</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9; border: 1px solid #ddd; border-radius: 0 0 5px 5px;">
          <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Customer Information</h2>
          <table style="width: 100%; margin-bottom: 20px;">
            <tr style="background: white;">
              <td style="padding: 8px; font-weight: bold; width: 30%; color: #667eea;">Full Name:</td>
              <td style="padding: 8px;">${fullName}</td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Email:</td>
              <td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr style="background: white;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Phone:</td>
              <td style="padding: 8px;"><a href="tel:${phone}">${phone}</a></td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">WhatsApp:</td>
              <td style="padding: 8px;"><a href="https://wa.me/${whatsappNumber.replace(/\D/g, '')}">${whatsappNumber}</a></td>
            </tr>
          </table>

          <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Project Details</h2>
          <table style="width: 100%; margin-bottom: 20px;">
            <tr style="background: white;">
              <td style="padding: 8px; font-weight: bold; width: 30%; color: #667eea;">Category:</td>
              <td style="padding: 8px;"><span style="background: #667eea; color: white; padding: 4px 8px; border-radius: 3px;">${category}</span></td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Project Title:</td>
              <td style="padding: 8px;">${projectTitle}</td>
            </tr>
            <tr style="background: white;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Description:</td>
              <td style="padding: 8px;">${projectDescription}</td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Budget Range:</td>
              <td style="padding: 8px;"><strong>₹${budgetRange}</strong></td>
            </tr>
            <tr style="background: white;">
              <td style="padding: 8px; font-weight: bold; color: #667eea;">Deadline:</td>
              <td style="padding: 8px;">${deadline}</td>
            </tr>
          </table>

          <div style="background: #e8f4f8; padding: 15px; border-left: 4px solid #667eea; margin-top: 20px;">
            <p style="margin: 0; font-size: 12px; color: #666;">
              ⏰ <strong>Submission Time:</strong> ${new Date().toLocaleString()}
            </p>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; font-size: 12px; color: #999;">
            <p style="margin: 5px 0;">This is an automated message from Smart Hub</p>
            <p style="margin: 5px 0;">Please respond to the customer within 24 hours</p>
          </div>
        </div>
      </div>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
      subject: `📋 New Quote Request - ${category} - ${projectTitle}`,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent to admin:", info.response);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
    throw new Error(`Email sending failed: ${error.message}`);
  }
}

/**
 * Send confirmation email to customer
 * @param {Object} quoteData - Quote request data
 * @returns {Promise<Object>} - Email response
 */
async function sendConfirmationEmail(quoteData) {
  try {
    const { fullName, email, projectTitle } = quoteData;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; color: white; border-radius: 5px 5px 0 0; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">✅ Quote Request Received!</h1>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9; border: 1px solid #ddd; border-radius: 0 0 5px 5px;">
          <p style="font-size: 16px; color: #333;">Hi <strong>${fullName}</strong>,</p>
          
          <p style="color: #555; line-height: 1.6;">
            Thank you for submitting your quote request for <strong>"${projectTitle}"</strong>. 
            We have received your request and will review it shortly.
          </p>

          <p style="color: #555; line-height: 1.6;">
            Our team will contact you within 24 hours via phone or WhatsApp with a customized quote 
            and project details. If you have any urgent questions, feel free to reach out to us.
          </p>

          <div style="background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0; border-radius: 3px;">
            <h3 style="margin-top: 0; color: #667eea;">What's Next?</h3>
            <ul style="color: #555; line-height: 1.8;">
              <li>📞 We'll call you soon with a detailed quote</li>
              <li>💬 Or contact via WhatsApp for quick updates</li>
              <li>📧 We'll also send the quote via email</li>
              <li>✍️ Review and confirm to get started</li>
            </ul>
          </div>

          <div style="background: #f0f0f0; padding: 15px; border-radius: 3px; margin: 20px 0;">
            <p style="margin: 0; font-size: 13px; color: #666;">
              <strong>Reference ID:</strong> ${new Date().getTime()}<br>
              <strong>Submitted:</strong> ${new Date().toLocaleString()}
            </p>
          </div>

          <p style="color: #555; line-height: 1.6;">
            Best regards,<br>
            <strong>Smart Hub Team</strong>
          </p>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="text-align: center; font-size: 12px; color: #999; margin: 0;">
            © 2026 Smart Hub. All rights reserved.
          </p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `✅ Quote Request Confirmed - Smart Hub`,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Confirmation email sent to customer:", info.response);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Confirmation email sending failed:", error.message);
    throw new Error(`Confirmation email sending failed: ${error.message}`);
  }
}

async function sendAnnouncementEmail(toEmail, subject, message) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: subject || "New Product Launch from Smart Hub",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); padding: 20px; color: white; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🚀 New Product Alert</h1>
          </div>
          <div style="padding: 24px; border: 1px solid #e2e8f0; border-radius: 0 0 8px 8px; background: #f8fafc;">
            <p style="margin: 0 0 12px; color: #0f172a; line-height: 1.7;">${message}</p>
            <p style="margin: 0; color: #475569;">Thanks for staying connected with Smart Hub.</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Announcement email sent:", info.response);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Announcement email failed:", error.message);
    throw new Error(`Announcement email failed: ${error.message}`);
  }
}

module.exports = {
  sendQuoteEmail,
  sendConfirmationEmail,
  sendAnnouncementEmail,
};
