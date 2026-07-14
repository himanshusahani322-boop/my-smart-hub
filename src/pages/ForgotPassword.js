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
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent. Please check your inbox.");
    } catch (err) {
      setMessage(err.message || "Could not send reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="auth-ambient" />
        <div className="auth-content">
          <div className="auth-brand">
            <Sparkles size={20} />
            <span>Smart Hub Auth</span>
          </div>
          <h1>Reset password</h1>
          <p>Enter your email and we’ll send a secure reset link.</p>
          <form onSubmit={handleReset} className="auth-form">
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Reset Email"}</button>
          </form>
          {message && <p className="auth-message">{message}</p>}
          <p className="auth-footer-link">
            Back to <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
