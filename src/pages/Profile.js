import React from "react";
import { Link } from "react-router-dom";
import "./Profile.css";

function Profile() {
  return (
    <main className="about-page-wrapper">
      {/* ================= HERO ================= */}
      <header className="about-hero-new">
        <div className="about-eyebrow-new">ABOUT SMART PROJECT HUB</div>

        <h1>
          Smart tools.<br />
          <span>Real impact.</span>
        </h1>

        <p>
          Smart Project Hub brings practical projects, learning resources
          and digital solutions together in one place — helping students,
          creators and growing teams learn, build and grow.
        </p>
      </header>

      {/* ================= WHAT WE DO ================= */}
      <section>
        <div className="about-container">
          <div className="about-section-heading">
            <div className="about-eyebrow-new">WHAT WE DO</div>

            <h2>Everything you need to learn and build.</h2>

            <p>
              Practical resources and reliable digital solutions designed
              around real-world needs.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon">📚</div>
              <h3>Learning Resources</h3>
              <p>
                Curated study materials and resources designed for practical learning.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">💻</div>
              <h3>Project Solutions</h3>
              <p>
                Practical projects and solutions that turn ideas into real outcomes.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">⚡</div>
              <h3>Digital Services</h3>
              <p>
                Modern digital tools and services that save time and deliver value.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">🤝</div>
              <h3>Support & Community</h3>
              <p>
                Reliable guidance and support for learners, creators and teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION ================= */}
      <section className="about-mission">
        <div className="about-container">
          <div className="about-mission-content">
            <div className="about-eyebrow-new">OUR MISSION</div>

            <h2>
              Empowering ideas.<br />
              Enabling growth.
            </h2>

            <p>
              We bridge the gap between learning and real-world application
              by providing practical resources, project solutions and
              innovative digital services that help people turn ideas
              into meaningful outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section>
        <div className="about-container">
          <div className="about-section-heading">
            <div className="about-eyebrow-new">WHY SMART PROJECT HUB</div>
            <h2>Built around what matters.</h2>
          </div>

          <div className="about-why-grid">
            <div className="about-why-card">
              <span>◈</span>
              <h3>Practical</h3>
              <p>
                Everything is designed around useful, real-world applications.
              </p>
            </div>

            <div className="about-why-card">
              <span>✓</span>
              <h3>Reliable</h3>
              <p>
                Clear information, dependable resources and quality-focused solutions.
              </p>
            </div>

            <div className="about-why-card">
              <span>◎</span>
              <h3>Accessible</h3>
              <p>
                Simple experiences and solutions designed to be easy to use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section>
        <div className="about-container">
          <div className="about-section-heading">
            <div className="about-eyebrow-new">PLATFORM</div>
            <h2>Growing with our community.</h2>
          </div>

          <div className="about-stats-grid">
            <div className="about-stat-item">
              <strong>100+</strong>
              <span>Projects</span>
            </div>

            <div className="about-stat-item">
              <strong>500+</strong>
              <span>Resources</span>
            </div>

            <div className="about-stat-item">
              <strong>10K+</strong>
              <span>Users</span>
            </div>

            <div className="about-stat-item">
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <div className="about-container">
        <div className="about-cta-box">
          <h2>Ready to explore?</h2>

          <p>
            Discover projects, resources and digital solutions built for your next step.
          </p>

          <Link to="/" className="about-btn">
            Explore Projects →
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Profile;
