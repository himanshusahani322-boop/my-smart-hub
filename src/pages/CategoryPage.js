import { Link, useParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import "./Home.css";

function CategoryPage() {
  const { categoryName } = useParams();
  const normalizedCategory = decodeURIComponent(categoryName || "");

  const categoryProducts = projects.filter(
    (project) =>
      project.branch.toLowerCase() ===
      normalizedCategory.toLowerCase()
  );

  return (
    <main className="home-page">
      <section className="category-hero">
        <span className="section-kicker">Category</span>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <h1>{normalizedCategory} Projects</h1>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Link
              to={`/study-material/${encodeURIComponent(
                normalizedCategory
              )}`}
              className="hero-cta"
            >
              Study Material
            </Link>

            <Link
              to={`/request-quote?category=${encodeURIComponent(
                normalizedCategory
              )}`}
              className="hero-action-btn"
            >
              Request Quote
            </Link>
          </div>
        </div>

        <p>
          Browse ready-made projects filtered for{" "}
          {normalizedCategory} students.
        </p>

        <Link to="/" className="hero-action-btn">
          Home
        </Link>
      </section>

      <section className="featured">
        <div className="section-heading">
          <span className="section-kicker">Filtered Products</span>
          <h2>{categoryProducts.length} Products Found</h2>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>This category is being updated. Please check back soon.</p>
          </div>
        ) : (
          <div className="project-grid">
            {categoryProducts.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default CategoryPage;