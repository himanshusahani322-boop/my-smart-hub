import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../services/firebase";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import "./Auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    // basic client-side validation
    const emailTrim = (email || "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrim || !emailRegex.test(emailTrim)) {
      setMessage("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      await sendPasswordResetEmail(auth, emailTrim);
      setMessage("Password reset email sent. Please check your inbox.");
    } catch (err) {
      // Map common Firebase errors to friendly messages
      const code = err?.code || err?.message || "";
      if (code.includes("auth/user-not-found")) {
        setMessage("No account found for this email.");
      } else if (code.includes("auth/invalid-email") || code.includes("invalid-email")) {
        setMessage("The email address is not valid.");
      } else if (code.includes("auth/missing-email") || code.includes("missing-email")) {
        setMessage("Please provide the email address associated with your account.");
      } else {
        setMessage(err.message || "Could not send reset email. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell auth-shell--centered">
      <section className="auth-card auth-card--small">
        <div className="auth-ambient auth-ambient--soft" />
        <div className="auth-content auth-content--compact">
          <div className="auth-brand auth-brand--soft">
            <Sparkles size={18} />
            <span>Smart Hub</span>
          </div>

          <div className="auth-about">
            <h2>About Smart Hub</h2>
            <p>
              Smart Hub delivers a premium e-commerce experience for students and professionals, offering curated essentials, secure checkout, and fast, reliable delivery.
            </p>
            <ul className="auth-about-features">
              <li>Trusted orders with secure payment and profile safety.</li>
              <li>Premium shopping experience built for modern learners.</li>
              <li>Reliable delivery and personalized tracking on every order.</li>
            </ul>
          </div>

          <h1>Reset password</h1>
          <p className="auth-subtitle">Enter your email and we’ll send a secure reset link shortly.</p>
          <form onSubmit={handleReset} className="auth-form auth-form--stacked">
            <label htmlFor="reset-email" className="auth-label">
              Email address
            </label>
            <input
              id="reset-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" disabled={loading} className="auth-button auth-button--primary">
              {loading ? "Sending..." : "Send Reset Email"}
            </button>
          </form>
          {message && <p className="auth-message auth-message--notice">{message}</p>}
          <p className="auth-footer-link auth-footer-link--small">
            Back to <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
