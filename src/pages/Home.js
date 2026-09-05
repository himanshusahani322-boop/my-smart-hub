import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import "./Home.css";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const categories = [
  {
    name: "Electrical",
    icon: "⚡",
    description: "Automation, power systems, solar and control projects.",
  },
  {
    name: "Electronics",
    icon: "🔌",
    description: "Sensor-based, embedded, alarm and smart device projects.",
  },
  {
    name: "CSE",
    icon: "💻",
    description: "Software, AI, web apps and database management systems.",
  },
  {
    name: "Civil",
    icon: "🏗️",
    description: "Models, structures, bridges and construction concepts.",
  },
  {
    name: "Mechanical",
    icon: "⚙️",
    description: "Machines, mechanisms, hydraulics and working prototypes.",
  },
];

const services = [
  {
    name: "Room Rent Hub",
    icon: "🏠",
    description: "Find PGs, rooms and rental properties easily.",
    link: "https://room-renthub.netlify.app/", // Replace with your actual URL
  },
  {
    name: "Leaf Saathi",
    icon: "🌿",
    description: "Plant care, gardening and green community platform.",
    link: "https://leafsaathi.netlify.app", // Replace with your actual URL
  },
  {
    name: "Stationery Shop",
    icon: "🛒",
    description: "Buy notebooks, pens and study essentials online.",
    link: "https://stationery-shops.netlify.app/", // Replace with your actual URL
  },
];

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(6000);
  const [stockOnly, setStockOnly] = useState(false);

  const filteredProjects = useMemo(() => {
    const result = projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.branch.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || project.branch === category;
      const matchesPrice = Number(project.price) <= Number(maxPrice);
      const matchesStock = !stockOnly || (project.stock || "In Stock") === "In Stock";

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return a.id - b.id;
    });
  }, [category, maxPrice, search, sort, stockOnly]);

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="section-kicker">Smart Project Hub</span>
          <h1>Buy Ready-Made Engineering Projects</h1>
          <p>
            Explore verified academic projects, ecommerce features, business
            solutions, and future-ready creative services in one premium hub.
          </p>

          <div className="hero-actions">
            <a href="#trending" className="hero-cta hero-btn">
              Shop Projects
            </a>
            <Link to="/business" className="hero-cta hero-btn">
              Business Solutions
            </Link>
            <Link to="/social" className="hero-cta hero-btn">
              Open Social Hub
            </Link>
          
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <span className="section-kicker">Categories</span>
          <h2>Explore Project Branches</h2>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <Link
              to={`/category/${item.name}`}
              className="category-card"
              key={item.name}
            >
              <span className="category-icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-section">
  <h2 className="section-title">Our Services</h2>

  <div className="services-grid">
    {services.map((service) => (
      <a
        key={service.name}
        href={service.link}
        target="_blank"
        rel="noopener noreferrer"
        className="service-card"
      >
        <div className="service-icon">{service.icon}</div>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </a>
    ))}
  </div>
</section>

      <section className="featured" id="trending">
        <div className="section-heading">
          <span className="section-kicker">Trending Products</span>
          <h2>Project Marketplace</h2>
        </div>

        <div className="shop-toolbar">
          <div className="search-field">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search projects or category"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="All">All Categories</option>
            {categories.map((item) => (
              <option value={item.name} key={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="rating">Highest Rating</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

          <label className="price-filter">
            Max ₹{maxPrice}
            <input
              type="range"
              min="1000"
              max="6000"
              step="500"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </label>

          <label className="stock-filter">
            <input
              type="checkbox"
              checked={stockOnly}
              onChange={(event) => setStockOnly(event.target.checked)}
            />
            In Stock
          </label>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="artists-section">
        <div className="section-heading">
          <span className="section-kicker coming-soon-kicker">🎨 Coming Soon</span>
          <h2>Discover Original Handmade Sketches</h2>
          <p>
            Browse artwork from talented artists, purchase original sketches,
            or request your own custom drawing. <strong>(Launching Soon)</strong>
          </p>
        </div>

        <div className="artists-coming-soon-banner">
          <div className="coming-soon-badge-lg">✨ Launching Soon</div>
          <h3>Custom Sketches & Artist Marketplace</h3>
          <p>
            We are onboarding professional sketch and portrait artists. Full artist profiles, artwork galleries, and custom sketch requests will be available here soon!
          </p>
        </div>

        <div className="artists-grid">
          <div className="artist-card coming-soon-card">
            <span className="coming-soon-overlay-badge">Coming Soon</span>
            <img
              src="/images/artists/artist1/t.jpeg"
              alt="Artist 1"
              loading="lazy"
              decoding="async"
            />

            <div className="artist-info">
              <h3>Artist One</h3>

              <p>
                Pencil Portrait & Realistic Sketch Artist
              </p>

              <ul>
                <li>✔ Original Handmade Sketches</li>
                <li>✔ Custom Portrait Artist</li>
                <li>✔ Premium Artwork</li>
              </ul>

              <button className="coming-soon-btn" disabled>Coming Soon</button>
            </div>
          </div>

          <div className="artist-card coming-soon-card">
            <span className="coming-soon-overlay-badge">Coming Soon</span>
            <img
              src="/images/artists/artist2/r.jpeg"
              alt="Artist 2"
              loading="lazy"
              decoding="async"
            />

            <div className="artist-info">
              <h3>Artist Two</h3>

              <p>
                Charcoal & Creative Drawing Artist
              </p>

              <ul>
                <li>✔ Handmade Sketches</li>
                <li>✔ Gift Portraits</li>
                <li>✔ Creative Artworks</li>
              </ul>

              <button className="coming-soon-btn" disabled>Coming Soon</button>
            </div>
          </div>

          <div className="artist-card coming-soon-card">
            <span className="coming-soon-overlay-badge">Coming Soon</span>
            <img
              src="/images/artists/artist3/s.jpeg"
              alt="Artist 3"
              loading="lazy"
              decoding="async"
            />

            <div className="artist-info">
              <h3>Artist Three</h3>

              <p>
                Professional Portrait Sketch Artist
              </p>

              <ul>
                <li>✔ Realistic Drawings</li>
                <li>✔ Customized Sketches</li>
                <li>✔ Fine Detailing</li>
              </ul>

              <button className="coming-soon-btn" disabled>Coming Soon</button>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-projects">
        <div className="section-heading">
          <span className="section-kicker">Featured Projects</span>
          <h2>Student Favorites</h2>
        </div>

        <div className="mini-grid">
          {projects.slice(0, 3).map((project) => (
            <Link to={`/project/${project.id}`} className="mini-card" key={project.id}>
              <img src={project.image} alt={project.name} loading="lazy" decoding="async" />
              <div>
                <h3>{project.name}</h3>
                <p>{project.branch} • ₹{project.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="section-heading">
          <span className="section-kicker">Testimonials</span>
          <h2>Trusted By Students And Businesses</h2>
        </div>

        <div className="testimonial-grid">
          <article>
            <p>"The project was ready to demonstrate and saved our final-year timeline."</p>
            <strong>Rahul, Electrical Student</strong>
          </article>
          <article>
            <p>"Clean website delivery and excellent support for our local business."</p>
            <strong>Ananya, Business Owner</strong>
          </article>
          <article>
            <p>"Smart Project Hub made buying academic projects feel simple and safe."</p>
            <strong>Farhan, CSE Student</strong>
          </article>
        </div>
      </section>

      <section className="newsletter">
        <div>
          <span className="section-kicker">Newsletter</span>
          <h2>Get new products and launch updates</h2>
        </div>
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            const input = event.currentTarget.querySelector("input");
            const email = input?.value?.trim();
            if (!email) return;
            try {
              const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/newsletter`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
              });
              const data = await response.json();
              alert(data.message || "Subscribed successfully");
              input.value = "";
            } catch (error) {
              alert("Unable to subscribe right now. Please try again later.");
            }
          }}
        >
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>
    </main>
  );
}

export default Home;
