import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { GitBranch, Globe, Eye, EyeOff } from "lucide-react";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(from, { replace: true });
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const firstTimer = window.setTimeout(() => setSceneReady(true), 350);
    return () => {
      window.clearTimeout(firstTimer);
    };
  }, []);

  return (
    <main className="login-shell">
      <div className="login-particles">
        {Array.from({ length: 8 }).map((_, index) => (
          <span key={index} className="login-particle" />
        ))}
      </div>

      <div className="login-scene login-scene--single">
        <section className={`login-card-wrap ${sceneReady ? "entered" : ""}`}>
          <div className="login-card">
            <div className="login-card-header">
              <h2>Welcome Back</h2>
              <p>Sign in with your secure credentials and keep your session protected.</p>
            </div>

            <form onSubmit={handleLogin} className="auth-form auth-form--stacked">
              <div className="form-group">
                <label htmlFor="login-email">Email</label>
                <div className="form-field">
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div className="field-border" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>
                <div className="form-field">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <div className="field-border" />
                </div>
              </div>

              <div className="options-row">
                <label>
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                  Remember me
                </label>
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <button type="submit" className="signin-button" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="social-actions">
              <button type="button" className="social-button">
                <Globe size={18} />
                <span>Continue with Google</span>
              </button>
              <button type="button" className="social-button">
                <GitBranch size={18} />
                <span>Continue with Facebook</span>
              </button>
            </div>

            <div className="footer-line">
              <span>Don�t have an account?</span>
              <Link to="/signup">Create Account</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
