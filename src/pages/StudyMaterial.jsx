import { Link, useParams } from "react-router-dom";
import "./StudyMaterial.css";

export default function StudyMaterial() {
  const { branch } = useParams();

  const cards = [
    {
      title: "Previous Year Question Papers",
      path: "pyq",
      icon: "📄",
      description: "Browse university-wise papers and open semester resources in one place.",
    },
    {
      title: "Result Portal",
      path: "result",
      icon: "🎓",
      description: "Access result listings and open detailed outcomes for each course.",
    },
    {
      title: "Government Vacancies",
      path: "vacancies",
      icon: "🏛️",
      description: "Jump to the latest government job updates and recruitment notices.",
    },
    {
      title: "Handwritten Notes",
      path: "notes",
      icon: "📝",
      description: "Preview curated notes and open topic-ready resources instantly.",
    },
  ];

  return (
    <div className="study-page">
      <div className="study-hero">
        <div className="study-pill">Study Material</div>
        <h1>{branch ? `${branch} Study Material` : "Study Material"}</h1>
        <p className="study-subtitle">
          Explore curated academic resources with a cleaner dashboard experience while keeping every route and download path intact.
        </p>
      </div>

      <div className="study-card-grid">
        {cards.map((card) =>
          card.path === "vacancies" ? (
            <a
              key={card.path}
              href="https://www.sarkariresult.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card study-card-link"
            >
              <div className="card-icon">{card.icon}</div>
              <div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <span className="card-arrow">↗</span>
            </a>
          ) : (
            <Link
              key={card.path}
              to={`/study-material/${branch}/${card.path}`}
              className="glass-card study-card-link"
            >
              <div className="card-icon">{card.icon}</div>
              <div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <span className="card-arrow">→</span>
            </Link>
          )
        )}
      </div>
    </div>
  );
}