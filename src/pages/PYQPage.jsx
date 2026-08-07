import { useParams, useNavigate, Link } from "react-router-dom";
import { pyqData } from "../data/pyqData";
import "./StudyMaterial.css";

export default function PYQPage() {
  const { branch } = useParams();
  const navigate = useNavigate();

  // Normalize branch name to match keys in pyqData (e.g., "Computer Science" -> "computer-science")
  const normalizedBranch = branch.toLowerCase().replace(/\s+/g, '-');
  const branchData = pyqData[normalizedBranch];

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="study-page">
      <button className="robotic-btn back-btn" onClick={handleBack}>
        ← Back
      </button>

      <div className="study-hero">
        <div className="study-pill">PYQs</div>
        <h1>{branch ? `${branch} – Select University for PYQs` : "Select University for PYQs"}</h1>
        <p className="study-subtitle">
          Choose a university to continue browsing question papers by course and semester.
        </p>
      </div>

      {branchData ? (
        <div className="study-card-grid">
          {Object.keys(branchData).map((uniKey) => (
            <Link
              key={uniKey}
              to={`/study-material/${branch}/pyq/${uniKey}`}
              className="glass-card study-card-link"
            >
              <div className="card-icon">🎓</div>
              <div>
                <h3>{branchData[uniKey].name}</h3>
                <p>Open available courses and semester-wise papers.</p>
              </div>
              <span className="card-arrow">→</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="study-empty">
          <div className="empty-icon">📚</div>
          <h3>Sorry, no question papers found for this branch yet.</h3>
          <p>New materials will appear here as soon as they are added.</p>
        </div>
      )}
    </div>
  );
}