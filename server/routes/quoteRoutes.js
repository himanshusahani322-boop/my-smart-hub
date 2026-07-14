const express = require("express");
const router = express.Router();
const { sendQuoteEmail, sendConfirmationEmail } = require("../services/emailService");
const {
  sendWhatsAppNotification,
  sendAdminWhatsAppNotification,
} = require("../services/whatsappService");

/**
 * Validate quote request data
 * @param {Object} data - Request data
 * @returns {Object} - Validation result with errors array
 */
function validateQuoteData(data) {
  const errors = [];

  // Full Name validation
  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.push("Full Name must be at least 2 characters");
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.push("Valid email is required");
  }

  // Phone validation (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!data.phone || !phoneRegex.test(data.phone.replace(/\D/g, ""))) {
    errors.push("Phone must be 10 digits");
  }

  // WhatsApp validation (10 digits)
  if (!data.whatsappNumber || !phoneRegex.test(data.whatsappNumber.replace(/\D/g, ""))) {
    errors.push("WhatsApp number must be 10 digits");
  }

  // Category validation
  const validCategories = ["Electrical", "Electronics", "CSE", "Civil", "Mechanical"];
  if (!data.category || !validCategories.includes(data.category)) {
    errors.push("Valid project category is required");
  }

  // Project Title validation
  if (!data.projectTitle || data.projectTitle.trim().length < 5) {
    errors.push("Project Title must be at least 5 characters");
  }

  // Project Description validation
  if (!data.projectDescription || data.projectDescription.trim().length < 20) {
    errors.push("Project Description must be at least 20 characters");
  }

  // Budget Range validation
  if (!data.budgetRange || data.budgetRange.trim().length === 0) {
    errors.push("Budget Range is required");
  }

  // Deadline validation
  if (!data.deadline || data.deadline.trim().length === 0) {
    errors.push("Deadline is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * POST /api/request-quote
 * Submit a new quote request
 */
router.post("/request-quote", async (req, res) => {
  try {
    console.log("📥 Received quote request:", req.body);

    // Validate request data
    const validation = validateQuoteData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors,
      });
    }

    const quoteData = {
      fullName: req.body.fullName.trim(),
      email: req.body.email.toLowerCase().trim(),
      phone: req.body.phone.replace(/\D/g, ""),
      whatsappNumber: req.body.whatsappNumber.replace(/\D/g, ""),
      category: req.body.category,
      projectTitle: req.body.projectTitle.trim(),
      projectDescription: req.body.projectDescription.trim(),
      budgetRange: req.body.budgetRange.trim(),
      deadline: req.body.deadline.trim(),
    };

    // Send emails (parallel execution)
    const emailPromises = [
      sendQuoteEmail(quoteData),
      sendConfirmationEmail(quoteData),
    ];

    const emailResults = await Promise.allSettled(emailPromises);
    console.log("📧 Email results:", emailResults);

    // Send WhatsApp notifications (parallel execution)
    const whatsappPromises = [
      sendWhatsAppNotification(quoteData),
    ];

    // Only add admin notification if configured
    if (process.env.ADMIN_WHATSAPP_NUMBER) {
      whatsappPromises.push(sendAdminWhatsAppNotification(quoteData));
    }

    const whatsappResults = await Promise.allSettled(whatsappPromises);
    console.log("💬 WhatsApp results:", whatsappResults);

    // Check if at least one notification method succeeded
    const emailSuccess = emailResults.some((result) => result.status === "fulfilled" && result.value.success);
    const whatsappSuccess = whatsappResults.some((result) => result.status === "fulfilled" && result.value.success);

    if (!emailSuccess && !whatsappSuccess) {
      return res.status(500).json({
        success: false,
        message: "Failed to send notifications. Please try again.",
      });
    }

    // Success response
    res.status(200).json({
      success: true,
      message: "Quote request submitted successfully! We'll contact you soon.",
      requestId: `QR-${Date.now()}`,
      notifications: {
        email: emailSuccess,
        whatsapp: whatsappSuccess,
      },
    });

    console.log("✅ Quote request processed successfully");
  } catch (error) {
    console.error("❌ Error processing quote request:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

module.exports = router;
