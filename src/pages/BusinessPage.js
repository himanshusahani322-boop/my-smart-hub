import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Rocket,
  ShieldCheck,
  Headset,
  TrendingUp,
  ChevronDown,
  MessageCircle,
  PhoneCall,
  Mail,
  ArrowUp,
  PieChart,
  Users,
  Settings,
} from "lucide-react";
import "./BusinessPage.css";

const catalogueProducts = [
  {
    id: "custom-website",
    title: "Custom Website",
    icon: "⌘",
    description: "Fast, responsive websites built around your brand.",
    features: ["SEO-ready structure", "Conversion-focused UI", "CMS integration"],
    tech: "React / Next.js",
    timeframe: "7–14 days",
    price: "₹25,000+",
    demo: "https://customwebsite-demo.netlify.app",
  },
  {
    id: "custom-app",
    title: "Custom App",
    icon: "▣",
    description: "Mobile and tablet applications designed for your workflow.",
    features: ["API integration", "Push notifications", "Admin dashboard"],
    tech: "Flutter / React Native",
    timeframe: "10–20 days",
    price: "₹40,000+",
    demo: "https://customapp-demo.netlify.app",
  },
  {
    id: "business-dashboard",
    title: "Business Dashboard",
    icon: "▥",
    description: "Analytics dashboards for smarter business decisions.",
    features: ["Live analytics", "Role-based access", "Custom reporting"],
    tech: "React / Node.js",
    timeframe: "8–15 days",
    price: "₹35,000+",
    demo: "https://dashboard-demo.netlify.app",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    icon: "✦",
    description: "Premium personal branding websites for professionals.",
    features: ["Modern UI/UX", "Lead capture", "SEO optimization"],
    tech: "React / Tailwind",
    timeframe: "5–8 days",
    price: "₹18,000+",
    demo: "https://himanshu322.netlify.app",
  },
  {
    id: "business-website",
    title: "Business Website",
    icon: "▤",
    description: "Professional company websites built for trust and leads.",
    features: ["Service sections", "Quote forms", "WhatsApp integration"],
    tech: "React / Tailwind",
    timeframe: "7–12 days",
    price: "₹20,000+",
    demo: "https://patwa-bartan.vercel.app/",
  },
  {
    id: "stationery-website",
    title: "Stationery Website",
    icon: "🛒",
    description: "Modern company websites and store interfaces for stationery.",
    features: ["Service sections", "Quote form", "WhatsApp flow"],
    tech: "React / Tailwind",
    timeframe: "6–10 days",
    price: "₹20,000+",
    demo: "https://stationery-shops.netlify.app/",
  },
  {
    id: "ecommerce-website",
    title: "E-Commerce Website",
    icon: "◇",
    description: "Complete online stores with payments and order management.",
    features: ["Secure checkout", "Order tracking", "Inventory management"],
    tech: "Next.js / Stripe",
    timeframe: "15–25 days",
    price: "₹55,000+",
    demo: "https://deep-automobile.netlify.app/",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    icon: "🍴",
    description: "Menu, booking and ordering experiences for restaurants.",
    features: ["Online ordering", "Table booking", "Gallery & menu"],
    tech: "React / Firebase",
    timeframe: "7–12 days",
    price: "₹22,000+",
    demo: "https://restaurant-demo.netlify.app",
  },
  {
    id: "hospital-website",
    title: "Hospital Website",
    icon: "🏥",
    description: "Appointment-focused healthcare websites with clean UX.",
    features: ["Doctor profiles", "Booking system", "Patient information"],
    tech: "Next.js / CMS",
    timeframe: "8–14 days",
    price: "₹28,000+",
    demo: "https://hospital-demo.netlify.app",
  },
  {
    id: "college-website",
    title: "College Website",
    icon: "🎓",
    description: "Complete educational websites for institutions.",
    features: ["Admissions pages", "News updates", "Course information"],
    tech: "Next.js / CMS",
    timeframe: "10–16 days",
    price: "₹45,000+",
    demo: "https://college-demo.netlify.app",
  },
  {
    id: "school-website",
    title: "School Website",
    icon: "🎒",
    description: "Admission, notices, gallery and student-friendly pages.",
    features: ["Responsive pages", "News updates", "Student portal"],
    tech: "Next.js / CMS",
    timeframe: "8–14 days",
    price: "₹24,000+",
    demo: "https://school-demo.netlify.app",
  },
];

const faqList = [
  {
    question: "How long does a project take?",
    answer: "Most standard websites take 7–14 days, while complex custom apps take 15–25 days depending on features.",
  },
  {
    question: "Can I request changes after delivery?",
    answer: "Yes! All our packages include revision cycles and post-launch support to ensure total satisfaction.",
  },
  {
    question: "Do you provide maintenance?",
    answer: "We offer monthly, quarterly, and annual maintenance plans covering updates, security, and hosting care.",
  },
  {
    question: "Can you build custom dashboards and apps?",
    answer: "Absolutely. We specialize in custom web apps, admin dashboards, and mobile applications tailored to your workflow.",
  },
];

function BusinessPage() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setContactForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="biz-page-wrapper">
      {/* ================= HERO SECTION ================= */}
      <header className="biz-hero">
        <div className="biz-container">
          <div className="biz-hero-grid">
            <div className="biz-hero-content">
              <div className="biz-eyebrow-pill">BUSINESS & IT SOLUTIONS</div>

              <h1>
                Smart IT solutions <br />
                for <span>modern businesses.</span>
              </h1>

              <p>
                We design, develop and deliver powerful digital solutions
                that help businesses build better experiences, streamline
                operations and grow with confidence.
              </p>

              <div className="biz-hero-buttons">
                <Link to="/request-quote" className="biz-btn biz-btn-primary">
                  Request a Quote →
                </Link>
                <a href="#services-catalogue" className="biz-btn biz-btn-secondary">
                  View Services
                </a>
              </div>

              <div className="biz-hero-features">
                <div className="biz-feature-item">
                  <Rocket size={18} />
                  <span>Fast Delivery</span>
                </div>
                <div className="biz-feature-item">
                  <ShieldCheck size={18} />
                  <span>Secure & Reliable</span>
                </div>
                <div className="biz-feature-item">
                  <Headset size={18} />
                  <span>24/7 Support</span>
                </div>
                <div className="biz-feature-item">
                  <TrendingUp size={18} />
                  <span>Scalable Solutions</span>
                </div>
              </div>
            </div>

            {/* 3D Visual Illustration (Matching Uploaded Design) */}
            <div className="biz-hero-visual">
              <div className="orb-bg"></div>

              <div className="floating-badge badge-pie">
                <PieChart size={20} />
              </div>
              <div className="floating-badge badge-users">
                <Users size={20} />
              </div>
              <div className="floating-badge badge-settings">
                <Settings size={20} />
              </div>

              <div className="graphic-stage">
                <svg viewBox="0 0 500 420" className="hero-3d-svg">
                  <defs>
                    <linearGradient id="blueTower" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient id="purpleBriefcase" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#6d28d9" />
                    </linearGradient>
                    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Stage Base */}
                  <ellipse cx="250" cy="330" rx="190" ry="65" fill="#0b1739" stroke="#1d4ed8" strokeWidth="2.5" />
                  <ellipse cx="250" cy="330" rx="165" ry="52" fill="#0f214d" stroke="#3b82f6" strokeWidth="2" filter="url(#neonGlow)" />

                  {/* Main Center Building */}
                  <path d="M210 290 L210 110 L250 80 L290 110 L290 290 Z" fill="url(#blueTower)" stroke="#60a5fa" strokeWidth="1.5" />
                  <path d="M250 80 L290 110 L290 290 L250 260 Z" fill="#1e40af" />
                  {/* Building Windows */}
                  <g fill="#93c5fd" opacity="0.85">
                    <rect x="222" y="130" width="10" height="14" rx="2" />
                    <rect x="236" y="130" width="10" height="14" rx="2" />
                    <rect x="222" y="152" width="10" height="14" rx="2" />
                    <rect x="236" y="152" width="10" height="14" rx="2" />
                    <rect x="222" y="174" width="10" height="14" rx="2" />
                    <rect x="236" y="174" width="10" height="14" rx="2" />
                    <rect x="222" y="196" width="10" height="14" rx="2" />
                    <rect x="236" y="196" width="10" height="14" rx="2" />
                  </g>
                  {/* Antenna */}
                  <line x1="250" y1="80" x2="250" y2="35" stroke="#60a5fa" strokeWidth="3" />
                  <circle cx="250" cy="33" r="4" fill="#93c5fd" filter="url(#neonGlow)" />

                  {/* Side Buildings */}
                  <path d="M140 310 L140 180 L185 155 L210 170 L210 310 Z" fill="url(#blueTower)" opacity="0.9" />
                  <path d="M290 310 L290 160 L335 135 L360 150 L360 310 Z" fill="url(#blueTower)" opacity="0.9" />

                  {/* Briefcase in Front */}
                  <g transform="translate(185, 235)">
                    <rect x="0" y="15" width="65" height="46" rx="8" fill="url(#purpleBriefcase)" stroke="#c084fc" strokeWidth="2" />
                    <path d="M22 15 L22 7 C22 4 25 2 29 2 L36 2 C40 2 43 4 43 7 L43 15" fill="none" stroke="#e9d5ff" strokeWidth="3" />
                    <rect x="26" y="32" width="13" height="11" rx="2" fill="#facc15" />
                  </g>

                  {/* Growth Bar Chart (Right Front) */}
                  <g transform="translate(315, 230)">
                    <rect x="0" y="45" width="12" height="35" rx="3" fill="#2563eb" />
                    <rect x="16" y="30" width="12" height="50" rx="3" fill="#3b82f6" />
                    <rect x="32" y="12" width="12" height="68" rx="3" fill="#60a5fa" />
                    <rect x="48" y="-8" width="12" height="88" rx="3" fill="#93c5fd" filter="url(#neonGlow)" />
                    {/* Arrow */}
                    <path d="M-8 55 Q 20 10 65 -20" fill="none" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
                    <polygon points="65,-25 72,-14 58,-14" fill="#60a5fa" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================= CORE SERVICES ================= */}
      <section className="biz-section">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">WHAT WE OFFER</div>
            <h2>End-to-end digital solutions</h2>
            <p>Everything your business needs to build, launch and grow digitally.</p>
          </div>

          <div className="biz-services-grid">
            <div className="biz-service-card">
              <div className="biz-service-icon">⌘</div>
              <h3>Website Development</h3>
              <p>Fast, modern and scalable websites built around your business goals.</p>
            </div>

            <div className="biz-service-card">
              <div className="biz-service-icon">▣</div>
              <h3>Mobile App Development</h3>
              <p>Custom applications for Android and iOS experiences.</p>
            </div>

            <div className="biz-service-card">
              <div className="biz-service-icon">▥</div>
              <h3>Dashboard & Web Apps</h3>
              <p>Powerful interfaces to manage business data and operations.</p>
            </div>

            <div className="biz-service-card">
              <div className="biz-service-icon">◇</div>
              <h3>E-Commerce Solutions</h3>
              <p>Secure online stores designed for conversions and growth.</p>
            </div>

            <div className="biz-service-card">
              <div className="biz-service-icon">⚙</div>
              <h3>Custom Software</h3>
              <p>Tailored software built specifically around your workflow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICE CATALOGUE ================= */}
      <section className="biz-section biz-catalogue-bg" id="services-catalogue">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">SERVICE CATALOGUE</div>
            <h2>Solutions built for real business needs</h2>
            <p>Choose a ready-to-start solution or request a custom implementation.</p>
          </div>

          <div className="biz-catalogue-grid">
            {catalogueProducts.map((product) => (
              <div className="biz-product-card" key={product.id}>
                <div className="biz-product-icon">{product.icon}</div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <ul className="biz-product-list">
                  {product.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>

                <div className="biz-product-meta">
                  <span>{product.tech}</span>
                  <strong>{product.timeframe}</strong>
                </div>

                <div className="biz-product-actions">
                  <Link to={`/service/${encodeURIComponent(product.title)}`} className="biz-act-btn details">
                    See Details
                  </Link>

                  {/* PRESERVED DEMO WEBSITE BACKEND LINK */}
                  <a
                    href={product.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="biz-act-btn demo"
                  >
                    Demo
                  </a>

                  <Link
                    to={`/request-quote?source=business&service=${encodeURIComponent(product.title)}`}
                    className="biz-act-btn quote"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="biz-section">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">OUR PROCESS</div>
            <h2>From idea to launch</h2>
            <p>A simple and transparent process designed to keep every project on track.</p>
          </div>

          <div className="biz-process-grid">
            <div className="biz-process-step">
              <div className="biz-process-number">01</div>
              <h3>Discovery</h3>
              <p>Understand your goals and requirements.</p>
            </div>

            <div className="biz-process-step">
              <div className="biz-process-number">02</div>
              <h3>Planning</h3>
              <p>Create roadmap, features and strategy.</p>
            </div>

            <div className="biz-process-step">
              <div className="biz-process-number">03</div>
              <h3>Design & Build</h3>
              <p>Develop a modern and scalable solution.</p>
            </div>

            <div className="biz-process-step">
              <div className="biz-process-number">04</div>
              <h3>Testing</h3>
              <p>Validate performance and quality.</p>
            </div>

            <div className="biz-process-step">
              <div className="biz-process-number">05</div>
              <h3>Launch</h3>
              <p>Deploy and provide ongoing support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="biz-section biz-why-dark">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">WHY CHOOSE US</div>
            <h2>Built for quality, speed and trust.</h2>
            <p>We focus on delivering useful digital products, not unnecessary complexity.</p>
          </div>

          <div className="biz-why-grid">
            <div className="biz-why-card">
              <div className="biz-why-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Efficient development without compromising quality.</p>
            </div>

            <div className="biz-why-card">
              <div className="biz-why-icon">◉</div>
              <h3>Premium Quality</h3>
              <p>Clean design and reliable implementation.</p>
            </div>

            <div className="biz-why-card">
              <div className="biz-why-icon">↗</div>
              <h3>Scalable Code</h3>
              <p>Solutions designed to grow with your business.</p>
            </div>

            <div className="biz-why-card">
              <div className="biz-why-icon">🔒</div>
              <h3>Secure Solutions</h3>
              <p>Security and reliability considered from day one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="biz-section">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">PRICING PLANS</div>
            <h2>Flexible options for every stage</h2>
            <p>Starting packages for common requirements. Custom projects can be quoted separately.</p>
          </div>

          <div className="biz-pricing-grid">
            <div className="biz-pricing-card">
              <h3>Starter</h3>
              <p className="biz-pricing-desc">For simple websites and small projects.</p>
              <div className="biz-price">₹15,000</div>
              <ul className="biz-pricing-list">
                <li>Landing page</li>
                <li>Basic SEO</li>
                <li>Responsive design</li>
              </ul>
              <Link to="/request-quote?plan=Starter" className="biz-price-btn">
                Choose Plan
              </Link>
            </div>

            <div className="biz-pricing-card popular">
              <span className="popular-tag">MOST POPULAR</span>
              <h3>Professional</h3>
              <p className="biz-pricing-desc">For business websites and applications.</p>
              <div className="biz-price">₹40,000</div>
              <ul className="biz-pricing-list">
                <li>Multi-page build</li>
                <li>CMS integration</li>
                <li>Priority support</li>
                <li>Revision cycles</li>
              </ul>
              <Link to="/request-quote?plan=Professional" className="biz-price-btn">
                Choose Plan
              </Link>
            </div>

            <div className="biz-pricing-card">
              <h3>Enterprise</h3>
              <p className="biz-pricing-desc">For custom systems and scaling businesses.</p>
              <div className="biz-price">₹90,000+</div>
              <ul className="biz-pricing-list">
                <li>Custom solutions</li>
                <li>Advanced integrations</li>
                <li>Dedicated support</li>
                <li>Scalable architecture</li>
              </ul>
              <Link to="/request-quote?plan=Enterprise" className="biz-price-btn">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="biz-stats-bar">
        <div className="biz-container">
          <div className="biz-stats-grid">
            <div className="biz-stat-item">
              <strong>500+</strong>
              <span>Projects Delivered</span>
            </div>
            <div className="biz-stat-item">
              <strong>120+</strong>
              <span>Happy Clients</span>
            </div>
            <div className="biz-stat-item">
              <strong>15+</strong>
              <span>Countries Served</span>
            </div>
            <div className="biz-stat-item">
              <strong>98%</strong>
              <span>Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="biz-section">
        <div className="biz-container">
          <div className="biz-section-heading">
            <div className="biz-eyebrow-pill">TESTIMONIALS</div>
            <h2>What our clients say</h2>
          </div>

          <div className="biz-testimonial-card">
            <div className="biz-stars">★★★★★</div>
            <p>
              “Smart Project Hub delivered an excellent solution for our business.
              The team was professional, responsive and understood our requirements.”
            </p>
            <strong>Rohit Sharma</strong>
            <small>CEO, TechNova Solutions</small>
          </div>
        </div>
      </section>

      {/* ================= FAQ + CONTACT ================= */}
      <section className="biz-section">
        <div className="biz-container">
          <div className="biz-faq-contact-grid">
            <div className="biz-faq-col">
              <div className="biz-eyebrow-pill">FAQ</div>
              <h2>Common questions</h2>

              <div className="biz-faq-list">
                {faqList.map((item, index) => (
                  <div
                    className={`biz-faq-item ${activeFaq === index ? "open" : ""}`}
                    key={index}
                    onClick={() => toggleFaq(index)}
                  >
                    <div className="biz-faq-q">
                      <span>{item.question}</span>
                      <ChevronDown size={18} className="biz-faq-arrow" />
                    </div>
                    {activeFaq === index && (
                      <div className="biz-faq-a">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="biz-contact-col">
              <div className="biz-eyebrow-pill">CONTACT US</div>
              <h2>Start your next project</h2>

              <form className="biz-contact-form" onSubmit={handleContactSubmit}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                />
                <textarea
                  placeholder="Tell us about your project"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                ></textarea>

                <button type="submit" className="biz-btn biz-btn-primary" style={{ width: "100%" }}>
                  Request Quote →
                </button>
                {submitted && (
                  <p className="biz-form-success">
                    Thank you! We will reach out to you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING ACTIONS ================= */}
      <div className="biz-floating-actions">
        <a href="https://wa.me/9807353944" target="_blank" rel="noreferrer" className="biz-float-btn whatsapp" title="WhatsApp">
          <MessageCircle size={20} />
        </a>
        <a href="tel:+919807353944" className="biz-float-btn call" title="Call Us">
          <PhoneCall size={20} />
        </a>
        <a href="mailto:hello@smartprojecthub.com" className="biz-float-btn mail" title="Email Us">
          <Mail size={20} />
        </a>
        <button
          type="button"
          className="biz-float-btn top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </main>
  );
}

export default BusinessPage;
