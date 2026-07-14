const twilio = require("twilio");

// Initialize Twilio client
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

/**
 * Send WhatsApp message with quote details
 * @param {Object} quoteData - Quote request data
 * @returns {Promise<Object>} - Message response
 */
async function sendWhatsAppNotification(quoteData) {
  try {
    const {
      fullName,
      phone,
      whatsappNumber,
      category,
      projectTitle,
      projectDescription,
      budgetRange,
      deadline,
    } = quoteData;

    // Format phone number for Twilio (international format with +)
    const phoneWithCountryCode = whatsappNumber.startsWith("+")
      ? whatsappNumber
      : "+91" + whatsappNumber.replace(/\D/g, "");

    // Create WhatsApp message
    const message = `
🎉 *Smart Hub - Quote Request Confirmed!* 🎉

Hi ${fullName}! 👋

We received your quote request for:
📌 *${projectTitle}*

━━━━━━━━━━━━━━━━━━
📋 *PROJECT DETAILS*
━━━━━━━━━━━━━━━━━━
Category: ${category}
Description: ${projectDescription.substring(0, 100)}...
Budget: ₹${budgetRange}
Deadline: ${deadline}

━━━━━━━━━━━━━━━━━━
⏳ *NEXT STEPS*
━━━━━━━━━━━━━━━━━━
✅ We're reviewing your project
✅ You'll receive a detailed quote within 24 hours
✅ Our team will contact you soon

📞 Phone: ${phone}
💬 WhatsApp: ${whatsappNumber}

Looking forward to working with you! 🚀

Best regards,
*Smart Hub Team*
    `.trim();

    const result = await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${phoneWithCountryCode}`,
      body: message,
    });

    console.log("✅ WhatsApp message sent:", result.sid);
    return { success: true, messageSid: result.sid };
  } catch (error) {
    console.error("❌ WhatsApp sending failed:", error.message);
    throw new Error(`WhatsApp sending failed: ${error.message}`);
  }
}

/**
 * Send admin notification via WhatsApp
 * @param {Object} quoteData - Quote request data
 * @returns {Promise<Object>} - Message response
 */
async function sendAdminWhatsAppNotification(quoteData) {
  try {
    const {
      fullName,
      email,
      phone,
      whatsappNumber,
      category,
      projectTitle,
      budgetRange,
    } = quoteData;

    const adminPhone = process.env.ADMIN_WHATSAPP_NUMBER;
    if (!adminPhone) {
      console.warn("⚠️ ADMIN_WHATSAPP_NUMBER not configured");
      return { success: false, message: "Admin phone not configured" };
    }

    const adminPhoneFormatted = adminPhone.startsWith("+")
      ? adminPhone
      : "+91" + adminPhone.replace(/\D/g, "");

    const message = `
🔔 *NEW QUOTE REQUEST ALERT* 🔔

📌 Project: ${projectTitle}
👤 Name: ${fullName}
📧 Email: ${email}
📞 Phone: ${phone}
💬 WhatsApp: ${whatsappNumber}
🏗️ Category: ${category}
💰 Budget: ₹${budgetRange}

⏰ Time: ${new Date().toLocaleString()}

👉 Please follow up with the client soon!
    `.trim();

    const result = await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${adminPhoneFormatted}`,
      body: message,
    });

    console.log("✅ Admin WhatsApp notification sent:", result.sid);
    return { success: true, messageSid: result.sid };
  } catch (error) {
    console.error("❌ Admin WhatsApp notification failed:", error.message);
    // Don't throw - this is optional admin notification
    return { success: false, error: error.message };
  }
}

module.exports = {
  sendWhatsAppNotification,
  sendAdminWhatsAppNotification,
};
