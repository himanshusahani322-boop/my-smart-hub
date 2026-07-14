import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./StudyMaterial.css";

export default function IndustryNews() {
  const { branch } = useParams();
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/news/${branch.toLowerCase()}`
        );

        const data = await res.json();

        setNews(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch news:", err);
        setNews([]);
      }
    };

    fetchNews();
  }, [branch]);

  return (
    <div className="study-page">
      <h1>{branch} Industry News</h1>

      <div className="semester-grid">
        {news.length === 0 ? (
          <p>No news available.</p>
        ) : (
          news.map((item, index) => (
            <a
              key={item.url || index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </a>
          ))
        )}
      </div>
    </div>
  );
}

//89993b82ddde570e7fb7b42fe35e34b6