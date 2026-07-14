import { Link, useParams } from "react-router-dom";
import "./StudyMaterial.css";

export default function StudyMaterial() {
  const { branch } = useParams();

  const cards = [
    { title: "Previous Year Question Papers", path: "pyq", icon: "📄" },
    { title: "Industry News & Reports", path: "news", icon: "📰" },
    { title: "Government Vacancies", path: "vacancies", icon: "🏛️" },
    { title: "Handwritten Notes", path: "notes", icon: "📝" },
  ];

  return (
    <div className="study-page">
      <h1>{branch} Study Material</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {cards.map((card) =>
          card.path === "vacancies" ? (
            <a
              key={card.path}
              href="https://www.sarkariresult.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card robotic-btn"
            >
              <div style={{ fontSize: "2rem" }}>{card.icon}</div>
              <h3>{card.title}</h3>
            </a>
          ) : (
            <Link
              key={card.path}
              to={`/study-material/${branch}/${card.path}`}
              className="glass-card robotic-btn"
            >
              <div style={{ fontSize: "2rem" }}>{card.icon}</div>
              <h3>{card.title}</h3>
            </Link>
          )
        )}
      </div>
    </div>
  );
}