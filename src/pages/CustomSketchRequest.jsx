import React from "react";
import { Link } from "react-router-dom";
import "./ArtistProfile.css";

function CustomSketchRequest() {
  return (
    <main className="artist-profile-page" style={{ paddingTop: "80px", textAlign: "center" }}>
      <div className="artist-coming-soon-notice" style={{ maxWidth: "600px", margin: "40px auto", flexDirection: "column", padding: "40px 30px" }}>
        <span style={{ fontSize: "16px", padding: "8px 20px" }}>✏️ Coming Soon</span>
        <h2 style={{ color: "#fff", marginTop: "15px", marginBottom: "10px" }}>Custom Sketch Request Service</h2>
        <p style={{ lineHeight: "1.6", color: "#cbd5e1" }}>
          Our custom handmade sketch ordering platform is under active development. You will soon be able to upload your photos and order custom portraits from expert artists!
        </p>
        <Link to="/" className="hero-btn" style={{ marginTop: "20px", display: "inline-block", textDecoration: "none", background: "linear-gradient(135deg,#4f8cff,#6c63ff)", color: "#fff", padding: "12px 28px", borderRadius: "12px", fontWeight: "600" }}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default CustomSketchRequest;
