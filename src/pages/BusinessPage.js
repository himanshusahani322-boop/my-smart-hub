import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Blocks,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Cloud,
  Cpu,
  Database,
  GraduationCap,
  Landmark,
  Layers3,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  PhoneCall,
  Play,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  TimerReset,
  Zap,
} from "lucide-react";
import "./BusinessPage.css";

const businessServices = [
  [
    "Custom Website",
    MonitorSmartphone,
    "Fast, secure websites tailored for your business.",
    ["SEO-ready structure", "Conversion-first UI", "CMS integration"],
    "React • Next.js",
    "7-14 days",
    "₹25,000+",
    "https://customwebsite-demo.netlify.app",
  ],

  [
    "Custom App",
    Cpu,
    "Mobile and tablet applications that accelerate business workflows.",
    ["API backend", "Push notifications", "Admin dashboard"],
    "Flutter • Firebase",
    "10-20 days",
    "₹40,000+",
    "https://customapp-demo.netlify.app",
  ],

  [
    "Custom Dashboard",
    BarChart3,
    "Business dashboards for analytics, sales and operations.",
    ["Live analytics", "Role-based access", "Custom reporting"],
    "React • Node.js",
    "8-15 days",
    "₹35,000+",
    "https://dashboard-demo.netlify.app",
  ],

  [
    "Portfolio Website",
    Sparkles,
    "Premium personal branding websites for professionals.",
    ["Motion-rich layout", "Lead capture", "Elegant CMS"],
    "Framer-like UI • React",
    "5-8 days",
    "₹18,000+",
    "https://himanshu322.netlify.app",
  ],

  [
    "Business Website",
    Building2,
    "Modern company websites that build trust and leads.",
    ["Service sections", "Quote form", "WhatsApp flow"],
    "React • Tailwind",
    "6-10 days",
    "₹20,000+",
    "https://patwa-bartan.vercel.app/",
  ],

  [
    "Stationary Website",
    Building2,
    "Modern company websites that build trust and leads.",
    ["Service sections", "Quote form", "WhatsApp flow"],
    "React • Tailwind",
    "6-10 days",
    "₹20,000+",
    "https://stationery-shops.netlify.app/",
  ],

  [
    "Restaurant Website",
    ShoppingBag,
    "Menu, booking, ordering and payment-ready websites.",
    ["Online orders", "Table booking", "Gallery showcase"],
    "React • Firebase",
    "7-12 days",
    "₹22,000+",
    "https://restaurant-demo.netlify.app",
  ],

  [
    "School Website",
    GraduationCap,
    "Admission, notices, gallery and student-friendly pages.",
    ["Responsive pages", "News updates", "Student portal"],
    "Next.js • CMS",
    "8-14 days",
    "₹24,000+",
    "https://school-demo.netlify.app",
  ],

  [
    "Hospital Website",
    ShieldCheck,
    "Appointment-ready healthcare websites with clear UX.",
    ["Doctor profiles", "Booking system", "Care info"],
    "React • Firebase",
    "9-16 days",
    "₹28,000+",
    "https://hospital-demo.netlify.app",
  ],

  [
    "College Website",
    Landmark,
    "Campus websites for admissions, notices, and student engagement.",
    ["Admissions pages", "News updates", "Course highlights"],
    "Next.js • CMS",
    "8-16 days",
    "₹45,000+",
    "https://college-demo.netlify.app",
  ],

  [
    "E-commerce Website",
    ShoppingBag,
    "Catalog, cart, checkout, payment and order tracking.",
    ["Secure checkout", "Order tracking", "Inventory sync"],
    "Next.js • Stripe",
    "15-25 days",
    "₹55,000+",
    "https://deep-automobile.netlify.app/",
  ],
];

const serviceCategories = [
  { name: "Website Development", icon: MonitorSmartphone, description: "Fast, premium and scalable websites for modern brands." },
  { name: "Mobile App Development", icon: Smartphone, description: "Cross-platform apps for product launches and field teams." },
  { name: "Dashboard Systems", icon: BarChart3, description: "Custom analytics dashboards for teams and operations." },
  { name: "E-commerce Solutions", icon: ShoppingBag, description: "Storefronts, carts, and checkout flows built for conversions." },
];

const whyChooseUs = [
  { title: "Fast Delivery", description: "Launch-ready work with clear milestones and rapid execution.", icon: Rocket },
  { title: "Premium Quality", description: "Pixel-perfect interfaces and resilient architecture for growth.", icon: BadgeCheck },
  { title: "Clean Code", description: "Maintainable systems designed for long-term scaling.", icon: Blocks },
  { title: "Responsive Design", description: "Beautiful experiences that feel natural on every screen.", icon: MonitorSmartphone },
  { title: "SEO Friendly", description: "Built for visibility, indexing, and performance from day one.", icon: Search },
  { title: "Lifetime Support", description: "Ongoing help, updates, and deployment guidance whenever needed.", icon: Briefcase },
  { title: "Money Back Guarantee", description: "Confidence backed by transparent delivery and quality commitment.", icon: CircleDollarSign },
  { title: "Secure Coding", description: "Modern safeguards, secure auth, and audit-friendly practices.", icon: ShieldCheck },
];

const processSteps = [
  { title: "Requirement Gathering", description: "We collect goals, audience, features, and business constraints." },
  { title: "Planning", description: "We define milestones, flows, architecture, and delivery scope." },
  { title: "Wireframe", description: "We sketch the experience and align priorities before building." },
  { title: "UI Design", description: "We render polished screens that feel premium and conversion-friendly." },
  { title: "Development", description: "We implement the product with modern, scalable engineering." },
  { title: "Testing", description: "We validate performance, responsiveness, and quality across devices." },
  { title: "Deployment", description: "We launch with support for hosting, SEO, analytics, and maintenance." },
  { title: "Maintenance", description: "We keep the product secure, updated, and future-ready." },
];

const techStack = [
  { name: "React", icon: Cpu },
  { name: "Next.js", icon: Zap },
  { name: "Node.js", icon: Database },
  { name: "Express", icon: Layers3 },
  { name: "MongoDB", icon: Database },
  { name: "Firebase", icon: Cloud },
  { name: "Python", icon: BrainIcon },
  { name: "Java", icon: Cpu },
  { name: "Flutter", icon: Smartphone },
  { name: "WordPress", icon: Building2 },
  { name: "AWS", icon: Cloud },
  { name: "Git", icon: GitIcon },
  { name: "GitHub", icon: GitIcon },
  { name: "OpenAI", icon: Bot },
  { name: "Gemini", icon: Sparkles },
  
];

const featuredProjects = [
];

const industries = ["Healthcare", "Education", "Restaurant", "Hospital", "Finance", "Construction", "Government", "Real Estate", "Travel", "NGO"];

const pricingPlans = [
  { name: "Starter", price: "₹15,000", description: "Perfect for quick launches and single-page growth projects.", features: ["Landing page", "Basic SEO", "1 revision cycle"], featured: false },
  { name: "Professional", price: "₹40,000", description: "Ideal for business websites and dashboards with premium polish.", features: ["Multi-page build", "CMS-ready setup", "Priority support"], featured: true },
  { name: "Enterprise", price: "₹90,000+", description: "For complex systems, automation, and full-scale digital delivery.", features: ["Custom modules", "Advanced integrations", "Dedicated roadmap"], featured: false },
];

const faqItems = [
  { question: "How fast can a project start?", answer: "Most projects begin within 2-3 working days after discovery and scope confirmation." },
  { question: "Do you build custom dashboards and apps?", answer: "Yes, we create custom dashboards, web apps, and mobile experiences with clean architecture." },
  { question: "Can I request a quote for a small business website?", answer: "Absolutely. We support startups, local businesses, and large teams with tailored quote options." },
  { question: "Do you provide maintenance after launch?", answer: "Yes, we offer support, updates, and performance care after deployment." },
];

const testimonials = [
  { name: "Aarav Sharma", company: "Bright Labs", country: "India", rating: 5, review: "The team delivered a polished digital experience faster than expected and the design quality felt premium." },
  { name: "Mina Patel", company: "Northfield Health", country: "Canada", rating: 5, review: "Their process was clear, thoughtful, and the product felt incredibly modern from day one." },
  { name: "Daniel Cruz", company: "Atlas Studio", country: "UK", rating: 5, review: "We launched a custom dashboard with confidence thanks to their engineering and design workflow." },
];

function BrainIcon(props) {
  return <Cpu {...props} />;
}

function GitIcon(props) {
  return <Sparkles {...props} />;
}

function BusinessPage() {
  const [stats, setStats] = useState({ projects: 0, clients: 0, countries: 0, satisfaction: 0 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const [quote, setQuote] = useState({ websiteType: "Business Website", pages: "5", features: "Basic SEO", hosting: "Cloud", maintenance: "Monthly" });
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", budget: "", timeline: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const targets = { projects: 500, clients: 120, countries: 15, satisfaction: 98 };
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStats({
        projects: Math.round(targets.projects * eased),
        clients: Math.round(targets.clients * eased),
        countries: Math.round(targets.countries * eased),
        satisfaction: Math.round(targets.satisfaction * eased),
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const estimatedPrice = useMemo(() => {
    const pageValue = Number(quote.pages || 1) * 1800;
    const featureValue = quote.features === "Advanced SEO" ? 6000 : quote.features === "E-commerce" ? 9000 : 3000;
    const hostingValue = quote.hosting === "Cloud" ? 2500 : quote.hosting === "Dedicated" ? 7000 : 1200;
    const maintenanceValue = quote.maintenance === "Monthly" ? 4000 : quote.maintenance === "Quarterly" ? 1800 : 1000;
    return pageValue + featureValue + hostingValue + maintenanceValue;
  }, [quote]);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="business-page">
      <section className="business-hero" aria-label="Business Studio hero">
        <div className="business-hero-backdrop" aria-hidden="true">
          <span className="shape shape-one" />
          <span className="shape shape-two" />
          <span className="shape shape-three" />
        </div>
        <div className="business-hero-content">
          <span className="section-kicker">Business Studio</span>
          <h1>Premium software agency for founders, brands, and fast-moving teams.</h1>
          <p>From polished websites and mobile apps to smart dashboards and automation, we design and ship business-ready digital products with clarity, speed, and enterprise-grade polish.</p>
          <div className="hero-actions">
            <Link to="/request-quote" className="hero-cta">Get Free Quote</Link>
            <Link to="/" className="hero-cta secondary">View Portfolio</Link>
          </div>
          <div className="hero-highlights" aria-label="Key statistics">
            <div className="hero-highlight-card">
              <strong>4.9/5</strong>
              <span>Client Rating</span>
            </div>
            <div className="hero-highlight-card">
              <strong>500+</strong>
              <span>Happy Clients</span>
            </div>
            <div className="hero-highlight-card">
              <strong>15+</strong>
              <span>Years Experience</span>
            </div>
            <div className="hero-highlight-card">
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>
          <div className="hero-logo-row" aria-label="Technologies we use">
            <span>React</span>
            <span>Next.js</span>
            <span>Firebase</span>
            <span>Flutter</span>
            <span>Node.js</span>
          </div>
        </div>
      </section>

      <section className="business-section stats-section">
        <div className="stats-grid">
          <article className="stat-card">
            <strong>{stats.projects}+</strong>
            <span>Projects</span>
          </article>
          <article className="stat-card">
            <strong>{stats.clients}+</strong>
            <span>Clients</span>
          </article>
          <article className="stat-card">
            <strong>{stats.countries}+</strong>
            <span>Countries</span>
          </article>
          <article className="stat-card">
            <strong>{stats.satisfaction}%</strong>
            <span>Client Satisfaction</span>
          </article>
        </div>
      </section>

      <section className="business-section">
        <div className="section-heading">
          <span className="section-kicker">Core Business Services</span>
          <h2>Focused service packages for your business goals</h2>
          <p>These offerings are tailored for business websites, apps, dashboards, and commerce platforms with premium delivery.</p>
        </div>
        <div className="service-category-grid">
          {serviceCategories.map(({ name, description, icon: Icon }) => (
            <article className="service-category-card" key={name}>
              <Icon size={24} />
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section alt">
        <div className="section-heading">
          <span className="section-kicker">Business Service Options</span>
          <h2>Ten core service offerings for your business</h2>
          <p>Only the key services you asked for are shown here, with clear details and quote actions for each business offering.</p>
        </div>
        <div className="service-grid">
          {businessServices.map(([title, Icon, description, features, technology, delivery, price, demo]) => (
            <article className="service-card" key={title}>
              <div className="service-icon-wrap">
                <Icon size={28} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="service-features">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="service-meta">
                <div>
                  <span>Technology</span>
                  <strong>{technology}</strong>
                </div>
                <div>
                  <span>Delivery</span>
                  <strong>{delivery}</strong>
                </div>
                <div>
                  <span>Starting</span>
                  <strong>{price}</strong>
                </div>
              </div>
              <div className="service-actions">

  <Link
    to={`/service/${encodeURIComponent(title)}`}
    className="service-link"
  >
    See Details
  </Link>

  <a
  href={demo}
  target="_blank"
  rel="noopener noreferrer"
  className="service-demo"
>
  Demo
</a>

  <Link
    to={`/request-quote?source=business&service=${encodeURIComponent(title)}`}
    className="service-cta"
  >
    Request Quote
  </Link>

</div>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section why-section" aria-labelledby="why-heading">
        <div className="section-heading">
          <span className="section-kicker">Why Choose Us</span>
          <h2 id="why-heading">Built for quality, speed, and long-term trust</h2>
        </div>
        <div className="why-grid">
          {whyChooseUs.map(({ title, description, icon: Icon }) => (
            <article className="why-card" key={title}>
              <div className="why-icon-wrap" aria-hidden="true">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section process-section">
        <div className="section-heading">
          <span className="section-kicker">Development Process</span>
          <h2>A structured delivery path from idea to launch</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <div className="process-index">0{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section tech-section" aria-labelledby="tech-heading">
        <div className="section-heading">
          <span className="section-kicker">Technology Stack</span>
          <h2 id="tech-heading">Modern tools for robust, scalable delivery</h2>
          <p>We use the latest frameworks and platforms to build fast, maintainable, and scalable products.</p>
        </div>
        <div className="tech-grid" role="list" aria-label="Technology stack">
          {techStack.map(({ name, icon: Icon }) => (
            <div className="tech-pill" key={name} role="listitem">
              <Icon size={16} aria-hidden="true" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="business-section portfolio-section">
        <div className="section-heading">
          <span className="section-kicker">Portfolio</span>
          <h2>Selected work that blends strategy and execution</h2>
        </div>
        <div className="portfolio-grid">
          {featuredProjects.map((project) => (
            <article className="portfolio-card" key={project.name}>
              <img src={project.image} alt={project.name} loading="lazy" decoding="async" />
              <div className="portfolio-card-body">
                <h3>{project.name}</h3>
                <p>{project.technology}</p>
                <div className="portfolio-actions">

  <a
  href={project.demo}
  target="_blank"
  rel="noopener noreferrer"
  className="portfolio-link"
>
  Live Demo
</a>

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="portfolio-link"
  >
    GitHub
  </a>

  <Link
    to={project.caseStudy}
    className="portfolio-link"
  >
    Case Study
  </Link>

</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section industries-section">
        <div className="section-heading">
          <span className="section-kicker">Industries We Serve</span>
          <h2>Trusted by modern organizations across diverse markets</h2>
        </div>
        <div className="industry-grid">
          {industries.map((industry) => (
            <div className="industry-pill" key={industry}>{industry}</div>
          ))}
        </div>
      </section>

      <section className="business-section pricing-section">
        <div className="section-heading">
          <span className="section-kicker">Pricing Plans</span>
          <h2>Flexible options for every stage of growth</h2>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article className={`pricing-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
              {plan.featured ? <span className="popular-badge">Most Popular</span> : null}
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <strong>{plan.price}</strong>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}><CheckCircle2 size={16} /> {feature}</li>
                ))}
              </ul>
              <Link to="/request-quote" className="hero-cta">Choose Plan</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section calculator-section">
        <div className="section-heading">
          <span className="section-kicker">Quote Calculator</span>
          <h2>Estimate your project investment instantly</h2>
        </div>
        <div className="calculator-grid">
          <div className="calculator-form-card">
            <label>
              <span>Website Type</span>
              <select value={quote.websiteType} onChange={(event) => setQuote((current) => ({ ...current, websiteType: event.target.value }))}>
                <option>Business Website</option>
                <option>Portfolio Website</option>
                <option>E-commerce Store</option>
                <option>Custom Web App</option>
              </select>
            </label>
            <label>
              <span>Pages</span>
              <select value={quote.pages} onChange={(event) => setQuote((current) => ({ ...current, pages: event.target.value }))}>
                <option value="3">3 Pages</option>
                <option value="5">5 Pages</option>
                <option value="8">8 Pages</option>
                <option value="12">12+ Pages</option>
              </select>
            </label>
            <label>
              <span>Features</span>
              <select value={quote.features} onChange={(event) => setQuote((current) => ({ ...current, features: event.target.value }))}>
                <option>Basic SEO</option>
                <option>Advanced SEO</option>
                <option>E-commerce</option>
                <option>Automation</option>
              </select>
            </label>
            <label>
              <span>Hosting</span>
              <select value={quote.hosting} onChange={(event) => setQuote((current) => ({ ...current, hosting: event.target.value }))}>
                <option>Shared</option>
                <option>Cloud</option>
                <option>Dedicated</option>
              </select>
            </label>
            <label>
              <span>Maintenance</span>
              <select value={quote.maintenance} onChange={(event) => setQuote((current) => ({ ...current, maintenance: event.target.value }))}>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>One-Time</option>
              </select>
            </label>
          </div>
          <div className="calculator-result-card">
            <span className="section-kicker">Estimated Investment</span>
            <h3>₹{estimatedPrice.toLocaleString()}</h3>
            <p>This estimate includes strategy, design, development, hosting consideration, and optional support coverage.</p>
            <div className="quote-breakdown">
              <div><span>Project Type</span><strong>{quote.websiteType}</strong></div>
              <div><span>Pages</span><strong>{quote.pages}</strong></div>
              <div><span>Features</span><strong>{quote.features}</strong></div>
              <div><span>Hosting</span><strong>{quote.hosting}</strong></div>
              <div><span>Support</span><strong>{quote.maintenance}</strong></div>
            </div>
            <Link to="/request-quote" className="hero-cta">Request Custom Quote</Link>
          </div>
        </div>
      </section>

      <section className="business-section testimonials-section">
        <div className="section-heading">
          <span className="section-kicker">Testimonials</span>
          <h2>What clients say about working with us</h2>
        </div>
        <div className="testimonial-card">
          <div className="testimonial-nav">
            <button type="button" onClick={() => setActiveTestimonial((current) => (current === 0 ? testimonials.length - 1 : current - 1))}><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => setActiveTestimonial((current) => (current + 1) % testimonials.length)}><ChevronRight size={18} /></button>
          </div>
          <div className="testimonial-stars">
            {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, index) => (
              <Star key={`${testimonials[activeTestimonial].name}-${index}`} size={16} fill="currentColor" />
            ))}
          </div>
          <p>“{testimonials[activeTestimonial].review}”</p>
          <strong>{testimonials[activeTestimonial].name}</strong>
          <span>{testimonials[activeTestimonial].company} • {testimonials[activeTestimonial].country}</span>
        </div>
      </section>

      <section className="business-section faq-section" aria-labelledby="faq-heading">
        <div className="section-heading">
          <span className="section-kicker">FAQ</span>
          <h2 id="faq-heading">Answers for common questions before we start</h2>
        </div>
        <div className="faq-list" role="list">
          {faqItems.map((item, index) => (
            <article className={`faq-item ${activeFaq === index ? "open" : ""}`} key={item.question} role="listitem">
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                aria-expanded={activeFaq === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{item.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-btn-${index}`}>
                <p>{item.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section contact-section">
        <div className="section-heading">
          <span className="section-kicker">Contact</span>
          <h2>Start your next project with a premium digital partner</h2>
        </div>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              <span>Name</span>
              <input value={contactForm.name} onChange={(event) => setContactForm((current) => ({ ...current, name: event.target.value }))} placeholder="Your name" required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={contactForm.email} onChange={(event) => setContactForm((current) => ({ ...current, email: event.target.value }))} placeholder="Email address" required />
            </label>
            <label>
              <span>Phone</span>
              <input value={contactForm.phone} onChange={(event) => setContactForm((current) => ({ ...current, phone: event.target.value }))} placeholder="Phone number" />
            </label>
            <label>
              <span>Budget</span>
              <input value={contactForm.budget} onChange={(event) => setContactForm((current) => ({ ...current, budget: event.target.value }))} placeholder="Estimated budget" />
            </label>
            <label>
              <span>Timeline</span>
              <input value={contactForm.timeline} onChange={(event) => setContactForm((current) => ({ ...current, timeline: event.target.value }))} placeholder="Preferred timeline" />
            </label>
            <label>
              <span>Project Description</span>
              <textarea value={contactForm.message} onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))} placeholder="Tell us about your idea" required />
            </label>
            <label className="attachment-field">
              <span>Attachment Upload</span>
              <input type="file" />
            </label>
            <button type="submit" className="hero-cta"><Send size={16} /> Request Quote</button>
            {submitted ? <p className="form-success">Thanks! We will get back to you with a tailored proposal shortly.</p> : null}
          </form>
          <div className="contact-side-card">
            <div className="contact-card-pill"><PhoneCall size={16} /> +91 98765 43210</div>
            <div className="contact-card-pill"><Mail size={16} /> hello@smartprojecthub.com</div>
            <div className="contact-card-pill"><TimerReset size={16} /> 24x7 Support</div>
            <div className="contact-card-pill"><Play size={16} /> Quick Consultation</div>
          </div>
        </div>
      </section>

      <section className="business-section cta-banner">
        <div>
          <span className="section-kicker">Ready to Start?</span>
          <h2>Ready to start your next project with a premium agency partner?</h2>
        </div>
      </section>

      <section className="business-section footer-cta">
        <div>
          <span className="section-kicker">Business Focused</span>
          <h3>Let’s shape a stronger digital presence for your business.</h3>
        </div>
        <Link to="/request-quote" className="hero-cta">Request Quote</Link>
      </section>

      <div className="floating-actions" aria-label="Quick actions">
        <a href="https://wa.me/9807353944" target="_blank" rel="noreferrer" className="floating-btn whatsapp"><MessageCircle size={18} /></a>
        <a href="tel:+919807353944" className="floating-btn call"><PhoneCall size={18} /></a>
        <a href="mailto:kumaraashis58819.com" className="floating-btn mail"><Mail size={18} /></a>
        <button type="button" className="floating-btn top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowRight size={18} /></button>
      </div>
    </main>
  );
}

export default BusinessPage;
