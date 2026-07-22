import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code,
  Cpu,
  FileText,
  Globe2,
  Layers,
  LifeBuoy,
  Monitor,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import "./Profile.css";

function Profile() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="about-eyebrow">About Smart Project Hub</span>
          <h1>Smart tools, learning resources and digital services designed for today’s student community.</h1>
          <p>
            We bring practical projects, study materials and service-ready solutions into one polished space so learners, creators and small teams can move forward with confidence.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/orders">
              Explore Projects
            </a>
            <a className="button button-secondary" href="/business">
              Discover Business Services
            </a>
          </div>
        </div>
        <div className="about-hero-visual">
          <div className="hero-panel">
            <div className="hero-badge">
              <Sparkles size={18} />
              <span>Study smarter with fewer steps</span>
            </div>
            <div className="hero-details">
              <p>Professional project guidance, responsive learning content and support that fits your pace.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">Who We Are</p>
          <h2>One platform for learning, building and launching digital work.</h2>
        </div>
        <p className="section-text">
          Smart Project Hub was created to support students, developers, freelancers and businesses with carefully selected learning resources, practical projects, AI-powered tools and digital services that are easy to use and built for real results.
        </p>
      </section>

      <section className="about-grid about-mission-vision">
        <article className="glass-card">
          <div className="card-icon soft-icon">
            <Globe2 size={22} />
          </div>
          <h3>Our Mission</h3>
          <p>
            To make learning, project development and digital services simple, practical, affordable and accessible. Every offering is chosen to help you build faster and learn with confidence.
          </p>
        </article>
        <article className="glass-card">
          <div className="card-icon soft-icon">
            <TrendingUp size={22} />
          </div>
          <h3>Our Vision</h3>
          <p>
            To become one of the most trusted platforms for education, innovation and digital solutions, helping students and small teams create work that feels professional and stands out.
          </p>
        </article>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">What We Offer</p>
          <h2>Practical services and resources for every step of the journey.</h2>
        </div>
        <div className="offerings-grid">
          <article className="feature-card">
            <div className="feature-icon">
              <BookOpen size={24} />
            </div>
            <h4>Academic Projects</h4>
            <p>Project templates and real examples built to help you complete assignments with clarity and structure.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <FileText size={24} />
            </div>
            <h4>Study Materials</h4>
            <p>Focused guides and reference notes designed for quick review and deeper understanding.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <ClipboardCheck size={24} />
            </div>
            <h4>Handwritten Notes</h4>
            <p>Clearly organized notes that help you retain key concepts and revise with confidence.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <FileText size={24} />
            </div>
            <h4>Previous Year Question Papers</h4>
            <p>Past papers with practical formatting to help you prepare for real exam patterns.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <Cpu size={24} />
            </div>
            <h4>AI Assistant</h4>
            <p>Smart support for research, code ideas and study questions so you can move through tasks efficiently.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <Monitor size={24} />
            </div>
            <h4>Business Solutions</h4>
            <p>Digital packages for startups and small teams that need a professional presence without complexity.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <Code size={24} />
            </div>
            <h4>Website Development</h4>
            <p>Modern landing pages, portfolio sites and business websites built to look sharp and run smoothly.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">
              <Layers size={24} />
            </div>
            <h4>Portfolio & Resume Services</h4>
            <p>Professional portfolio and resume support to help you present your experience clearly and confidently.</p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">Why Choose Smart Project Hub</p>
          <h2>Built around reliability, clarity and fast results.</h2>
        </div>
        <div className="trust-grid">
          {[
            { icon: CheckCircle2, title: "High Quality Resources", text: "Every resource is selected for accuracy and real classroom or client use." },
            { icon: BookOpen, title: "Practical Learning", text: "The focus is on skills you can apply immediately, not just theory." },
            { icon: Users, title: "Beginner Friendly", text: "Guides and tools are written to help anyone start with confidence." },
            { icon: Zap, title: "Regular Updates", text: "Content is refreshed often so materials stay current and reliable." },
            { icon: Monitor, title: "Fast Performance", text: "Lightweight pages and assets load quickly on any device." },
            { icon: Globe2, title: "Responsive Design", text: "Everything is optimized for mobile, tablet and desktop use." },
            { icon: ShieldCheck, title: "Secure Experience", text: "We use trusted workflows to protect your access and study work." },
            { icon: LifeBuoy, title: "Professional Support", text: "Clear guidance and help when you need it most." },
          ].map((item) => (
            <article className="trust-card" key={item.title}>
              <div className="trust-icon"><item.icon size={20} /></div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">Who We Help</p>
          <h2>Solutions for students, freelancers and growing teams.</h2>
        </div>
        <div className="audience-grid">
          {[
            { title: "Students", text: "Clear study resources and project examples that make academic work easier to manage." },
            { title: "Developers", text: "Ready-to-use project templates and tools that speed up learning and real work." },
            { title: "Freelancers", text: "Professional digital services and portfolio support to win more clients." },
            { title: "Startups", text: "Affordable website and service packages that help new teams launch fast." },
            { title: "Small Businesses", text: "Practical digital support for branding, websites and online visibility." },
            { title: "Professionals", text: "A polished platform for building better presentations, resumes and project deliverables." },
          ].map((item) => (
            <article className="audience-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-highlights">
        <div className="section-title">
          <p className="section-eyebrow">Platform Highlights</p>
          <h2>Real numbers that show a practical platform.</h2>
        </div>
        <div className="stats-grid">
          {[
            { value: "100+", label: "Projects" },
            { value: "500+", label: "Study Resources" },
            { value: "Multiple", label: "Categories" },
            { value: "Regular", label: "Updates" },
            { value: "Fast", label: "Access" },
            { value: "Growing", label: "Community" },
          ].map((item) => (
            <article className="stat-block" key={item.label}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">Technologies We Use</p>
          <h2>A modern stack for better projects and reliable delivery.</h2>
        </div>
        <div className="tech-grid">
          {[
            "React",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Firebase",
            "GitHub",
            "Netlify",
            "Modern Web Technologies",
          ].map((name) => (
            <div className="tech-item" key={name}>
              <div className="tech-icon">
                {name === "React" && <Code size={18} />}
                {name === "JavaScript" && <Zap size={18} />}
                {name === "HTML5" && <FileText size={18} />}
                {name === "CSS3" && <Monitor size={18} />}
                {name === "Firebase" && <Cpu size={18} />}
                {name === "GitHub" && <Globe2 size={18} />}
                {name === "Netlify" && <Layers size={18} />}
                {name === "Modern Web Technologies" && <Award size={18} />}
              </div>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="section-title">
          <p className="section-eyebrow">Our Values</p>
          <h2>Principles that guide every resource and service.</h2>
        </div>
        <div className="values-grid">
          {[
            { title: "Quality", text: "Every item is selected for usefulness, clarity and performance." },
            { title: "Innovation", text: "We focus on modern approaches that help you move faster and learn smarter." },
            { title: "Trust", text: "Our platform is built around clear expectations and dependable delivery." },
            { title: "Transparency", text: "Pricing and service details are simple, direct and easy to understand." },
            { title: "Continuous Learning", text: "We keep adding new content so the platform grows with your needs." },
            { title: "Customer Satisfaction", text: "Support and resources are designed to help you complete work with confidence." },
          ].map((item) => (
            <article className="value-card" key={item.title}>
              <div className="value-pill">{item.title}</div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section about-faq">
        <div className="section-title">
          <p className="section-eyebrow">Frequently Asked Questions</p>
          <h2>Answers to the most common questions.</h2>
        </div>
        <div className="faq-grid">
          {[
            {
              question: "Can I use these resources for college projects?",
              answer: "Yes. The resources are designed to support academic work, with clear structure and practical examples that can be adapted to your assignments.",
            },
            {
              question: "Do you provide help for website development?",
              answer: "We offer website development services and project templates that support responsive design, modern layouts and fast delivery.",
            },
            {
              question: "What makes Smart Project Hub different?",
              answer: "Our focus is on practical outcomes: resources that are easy to follow, tools that support real work, and services that help you launch with confidence.",
            },
            {
              question: "Are the notes and papers updated regularly?",
              answer: "Yes. We refresh study materials and question papers so they remain relevant to current coursework and exam patterns.",
            },
            {
              question: "Is the platform beginner friendly?",
              answer: "Absolutely. The content is written to be accessible while still supporting deeper learning and professional output.",
            },
            {
              question: "How can I get support if I need help?",
              answer: "You can reach out through the website and we will assist with guidance, resource suggestions and service options when needed.",
            },
          ].map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="about-eyebrow">Ready to get started?</p>
          <h2>Explore projects, learning resources and digital services in one place.</h2>
          <p>Smart Project Hub brings the tools and guidance you need to complete your next project with clarity and speed.</p>
        </div>
        <div className="cta-actions">
          <a className="button button-primary" href="/orders">
            Browse Projects
            <ArrowRight size={16} />
          </a>
          <a className="button button-secondary" href="/business">
            View Solutions
          </a>
        </div>
      </section>
    </main>
  );
}

export default Profile;
