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
      <div className="study-hero">
        <div className="study-pill">Industry News</div>
        <h1>{branch ? `${branch} Industry News` : "Industry News"}</h1>
        <p className="study-subtitle">
          Stay updated with recent opportunities, trends, and announcements for your branch.
        </p>
      </div>

      <div className="study-card-grid">
        {news.length === 0 ? (
          <div className="study-empty">
            <div className="empty-icon">📰</div>
            <h3>No news available.</h3>
            <p>Fresh industry updates will appear here once they are published.</p>
          </div>
        ) : (
          news.map((item, index) => (
            <a
              key={item.url || index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card study-card-link"
            >
              <div className="card-icon">🗞️</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="card-arrow">↗</span>
            </a>
          ))
        )}
      </div>
    </div>
  );
}