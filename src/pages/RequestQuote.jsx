import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./RequestQuote.css";

export default function RequestQuote() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    category: "Electrical",
    projectTitle: "",
    projectDescription: "",
    budgetRange: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");

    if (category) {
      setFormData((prev) => ({ ...prev, category }));
    }
  }, [location.search]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  // Client-side validation
  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full Name must be at least 2 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Phone validation (10 digits)
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone) {
      newErrors.phone = "Phone Number is required";
    } else if (phoneDigits.length !== 10) {
      newErrors.phone = "Phone Number must be 10 digits";
    }

    // WhatsApp validation (10 digits)
    const whatsappDigits = formData.whatsappNumber.replace(/\D/g, "");
    if (!formData.whatsappNumber) {
      newErrors.whatsappNumber = "WhatsApp Number is required";
    } else if (whatsappDigits.length !== 10) {
      newErrors.whatsappNumber = "WhatsApp Number must be 10 digits";
    }

    // Project Title validation
    if (!formData.projectTitle.trim()) {
      newErrors.projectTitle = "Project Title is required";
    } else if (formData.projectTitle.trim().length < 5) {
      newErrors.projectTitle = "Project Title must be at least 5 characters";
    }

    // Project Description validation
    if (!formData.projectDescription.trim()) {
      newErrors.projectDescription = "Project Description is required";
    } else if (formData.projectDescription.trim().length < 20) {
      newErrors.projectDescription = "Project Description must be at least 20 characters";
    }

    // Budget Range validation
    if (!formData.budgetRange.trim()) {
      newErrors.budgetRange = "Budget Range is required";
    }

    // Deadline validation
    if (!formData.deadline.trim()) {
      newErrors.deadline = "Deadline is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please fill in all required fields correctly",
        confirmButtonColor: "#667eea",
      });
      return;
    }

    setLoading(true);

    try {
      // Send data to backend
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/request-quote`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Success response
      Swal.fire({
        icon: "success",
        title: "Quote Request Submitted!",
        html: `
          <div style="text-align: left;">
            <p><strong>Request ID:</strong> ${response.data.requestId}</p>
            <p>Thank you for your request! We've sent you a confirmation email and will contact you within 24 hours via:</p>
            <ul style="margin: 10px 0; text-align: left;">
              <li>📧 Email: ${formData.email}</li>
              <li>📞 Phone: ${formData.phone}</li>
              <li>💬 WhatsApp: ${formData.whatsappNumber}</li>
            </ul>
          </div>
        `,
        confirmButtonColor: "#667eea",
        confirmButtonText: "Done",
      });

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        whatsappNumber: "",
        category: "Electrical",
        projectTitle: "",
        projectDescription: "",
        budgetRange: "",
        deadline: "",
      });
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to submit quote request. Please try again.";

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: errorMessage,
        confirmButtonColor: "#667eea",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="request-quote-container">
      {/* Header Section */}
      <div className="request-quote-header">
        <div className="header-content">
          <h1>Request a Quote</h1>
          <p>Tell us about your project, and we'll provide you with a detailed quotation</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="request-quote-form-wrapper">
        <form onSubmit={handleSubmit} className="request-quote-form">
          {/* Personal Information Section */}
          <div className="form-section">
            <h2 className="section-title">📋 Personal Information</h2>

            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className={`form-control ${errors.fullName ? "error" : ""}`}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                className={`form-control ${errors.email ? "error" : ""}`}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* Phone & WhatsApp (Two columns) */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="10-digit number"
                  className={`form-control ${errors.phone ? "error" : ""}`}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="whatsappNumber">
                  WhatsApp Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="whatsappNumber"
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleInputChange}
                  placeholder="10-digit number"
                  className={`form-control ${errors.whatsappNumber ? "error" : ""}`}
                />
                {errors.whatsappNumber && (
                  <span className="error-message">{errors.whatsappNumber}</span>
                )}
              </div>
            </div>
          </div>

          {/* Project Information Section */}
          <div className="form-section">
            <h2 className="section-title">🏗️ Project Information</h2>

            {/* Category */}
            <div className="form-group">
              <label htmlFor="category">
                Project Category <span className="required">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="Electrical">Electrical Engineering</option>
                <option value="Electronics">Electronics Engineering</option>
                <option value="CSE">Computer Science Engineering</option>
                <option value="Civil">Civil Engineering</option>
                <option value="Mechanical">Mechanical Engineering</option>
              </select>
            </div>

            {/* Project Title */}
            <div className="form-group">
              <label htmlFor="projectTitle">
                Project Title <span className="required">*</span>
              </label>
              <input
                type="text"
                id="projectTitle"
                name="projectTitle"
                value={formData.projectTitle}
                onChange={handleInputChange}
                placeholder="Give your project a catchy title"
                className={`form-control ${errors.projectTitle ? "error" : ""}`}
              />
              {errors.projectTitle && (
                <span className="error-message">{errors.projectTitle}</span>
              )}
            </div>

            {/* Project Description */}
            <div className="form-group">
              <label htmlFor="projectDescription">
                Project Description <span className="required">*</span>
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                value={formData.projectDescription}
                onChange={handleInputChange}
                placeholder="Describe your project in detail... (minimum 20 characters)"
                rows="5"
                className={`form-control ${errors.projectDescription ? "error" : ""}`}
              />
              <small className="text-muted">
                Character count: {formData.projectDescription.length}/500
              </small>
              {errors.projectDescription && (
                <span className="error-message">{errors.projectDescription}</span>
              )}
            </div>
          </div>

          {/* Budget & Timeline Section */}
          <div className="form-section">
            <h2 className="section-title">💰 Budget & Timeline</h2>

            {/* Budget Range */}
            <div className="form-group">
              <label htmlFor="budgetRange">
                Budget Range <span className="required">*</span>
              </label>
              <select
                id="budgetRange"
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleInputChange}
                className={`form-control ${errors.budgetRange ? "error" : ""}`}
              >
                <option value="">Select Budget Range</option>
                <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
                <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
                <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                <option value="₹1,00,000 - ₹5,00,000">₹1,00,000 - ₹5,00,000</option>
                <option value="₹5,00,000+">₹5,00,000+</option>
              </select>
              {errors.budgetRange && (
                <span className="error-message">{errors.budgetRange}</span>
              )}
            </div>

            {/* Deadline */}
            <div className="form-group">
              <label htmlFor="deadline">
                Project Deadline <span className="required">*</span>
              </label>
              <select
                id="deadline"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className={`form-control ${errors.deadline ? "error" : ""}`}
              >
                <option value="">Select Timeline</option>
                <option value="ASAP (Within 1 week)">ASAP (Within 1 week)</option>
                <option value="1-2 weeks">1-2 weeks</option>
                <option value="2-4 weeks">2-4 weeks</option>
                <option value="1-3 months">1-3 months</option>
                <option value="3-6 months">3-6 months</option>
                <option value="6+ months">6+ months</option>
              </select>
              {errors.deadline && (
                <span className="error-message">{errors.deadline}</span>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Submitting...
                </>
              ) : (
                <>
                  📤 Submit Quote Request
                </>
              )}
            </button>
          </div>

          {/* Info Message */}
          <div className="info-message">
            <p>
              ✅ After submission, you'll receive a confirmation email and our team will
              contact you via phone/WhatsApp within 24 hours with a detailed quote.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}