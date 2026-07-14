import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../services/firebase";
import { Sparkles } from "lucide-react";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // set display name on Firebase user profile
      if (name && userCredential.user) {
        try {
          await updateProfile(userCredential.user, { displayName: name });
        } catch (err) {
          // non-fatal
          console.warn("updateProfile failed", err);
        }
      }

      // persist extra profile data locally so UserContext can load it
      try {
        const uid = userCredential.user.uid;
        const extras = { fullName: name, phone, age, location };
        localStorage.setItem(`user_extra_${uid}`, JSON.stringify(extras));
      } catch (err) {
        console.warn("saving user extras failed", err);
      }

      setEmail("");
      setPassword("");
      setName("");
      setPhone("");
      setAge("");
      setLocation("");

      navigate("/");
    } catch (error) {
      alert(error.message);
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
          <h1>Create your account</h1>
          <p>Join the futuristic project marketplace and unlock your professional profile.</p>
          <form onSubmit={handleSignup} className="auth-form">
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
            <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Create Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button>
          </form>
          <p className="auth-footer-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;