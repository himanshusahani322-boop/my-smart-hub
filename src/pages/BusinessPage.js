import { Link } from "react-router-dom";
import { Bot, Building2, Cpu, GraduationCap, Landmark, MonitorSmartphone, Paintbrush, Search, ShieldCheck, ShoppingBag, Sparkles, Wrench } from "lucide-react";
import projects from "../data/projects";
import "./BusinessPage.css";

const businessServices = [
  ["Custom Website Development", MonitorSmartphone, "Fast, secure websites tailored for your business."],
  ["Custom Android App", Cpu, "Feature-rich mobile apps with clean user journeys."],
  ["Custom Dashboard", ShoppingBag, "Business dashboards for analytics, sales and operations."],
  ["Portfolio Website", Sparkles, "Premium personal branding websites for professionals."],
  ["Business Website", Building2, "Modern company websites that build trust and leads."],
  ["Restaurant Website", ShoppingBag, "Menu, booking, ordering and payment-ready websites."],
  ["School Website", GraduationCap, "Admission, notices, gallery and student-friendly pages."],
  ["Hospital Website", ShieldCheck, "Appointment-ready healthcare websites with clear UX."],
  ["College ERP", Landmark, "Student, staff, fee and academic management systems."],
  ["Inventory System", Wrench, "Stock, billing and reporting tools for daily operations."],
  ["Billing Software", ShoppingBag, "Invoice, GST-ready billing and customer records."],
  ["E-commerce Website", ShoppingBag, "Catalog, cart, checkout, payment and order tracking."],
  ["AI Chatbot Integration", Bot, "Smart chat assistants for support and lead capture."],
  ["Payment Gateway", ShieldCheck, "Secure payment gateway setup and checkout integration."],
  ["SEO", Search, "Search-friendly structure, speed and metadata optimization."],
  ["Maintenance", Wrench, "Ongoing updates, bug fixes, backup and performance care."],
];

const categories = ["Civil", "Mechanical", "Electrical", "Electronics", "CSE"];

function BusinessPage() {
  const categoryProducts = categories.map((category) => ({
    category,
    items: projects.filter((project) => project.branch === category).slice(0, 5),
  }));

  return (
    <main className="business-page">
      <section className="business-hero">
        <div className="business-hero-content">
          <span className="section-kicker">Business Studio</span>
          <h1>Launch premium digital experiences your business can grow with.</h1>
          <p>From polished websites and mobile apps to smart dashboards and custom request flows, this dedicated business landing page brings together the best of our services in one modern experience.</p>
          <div className="hero-actions">
            <Link to="/request-quote" className="hero-cta">Start a Project</Link>
            <Link to="/" className="hero-cta secondary">Back to Home</Link>
          </div>
        </div>
      </section>

      <section className="business-section">
        <div className="section-heading">
          <span className="section-kicker">About</span>
          <h2>Built for local businesses, startups, and growing teams</h2>
          <p>We combine design, development, and delivery into a streamlined experience so you can launch faster with confidence.</p>
        </div>
        <div className="info-grid">
          <article className="info-card">
            <h3>Modern UI</h3>
            <p>Clean, responsive, and conversion-focused experiences for your brand.</p>
          </article>
          <article className="info-card">
            <h3>Scalable Builds</h3>
            <p>Solutions designed to expand as your business grows and your needs evolve.</p>
          </article>
          <article className="info-card">
            <h3>Fast Delivery</h3>
            <p>Reliable workflows, transparent communication, and launch-ready implementation.</p>
          </article>
        </div>
      </section>

      <section className="business-section alt">
        <div className="section-heading">
          <span className="section-kicker">Learn</span>
          <h2>Explore services, workflows, and sample products</h2>
        </div>
        <div className="service-grid">
          {businessServices.map(([title, Icon, description]) => (
            <div className="service-card" key={title}>
              <Icon size={28} />
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-actions">
                <span className="quote-chip">Custom plan available</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="business-section" aria-labelledby="quote-section-heading">
        <div className="section-heading">
          <span className="section-kicker">Request Quote</span>
          <h2 id="quote-section-heading">Tell us what you want to build</h2>
          <p>Share your idea, timeline, and budget and we will help turn it into a polished digital product.</p>
        </div>
        <div className="category-stack">
          {categoryProducts.map(({ category, items }) => (
            <div className="category-panel" key={category}>
              <div className="category-panel-header">
                <h3>{category}</h3>
                <Link to={`/category/${encodeURIComponent(category)}`}>Explore</Link>
              </div>
              <div className="mini-grid">
                {items.map((project) => (
                  <Link to={`/project/${project.id}`} className="mini-card" key={project.id}>
                    <img src={project.image} alt={project.name} />
                    <div>
                      <h4>{project.name}</h4>
                      <p>₹{project.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="highlight-card">
          <Paintbrush size={32} />
          <div>
            <h3>Need a custom build?</h3>
            <p>Use the same premium request workflow to describe your project, timeline, and budget.</p>
          </div>
          <Link to="/request-quote" className="hero-cta">Custom Project Request</Link>
        </div>
      </section>
    </main>
  );
}

export default BusinessPage;
