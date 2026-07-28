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

      <h1>{branch} – Select University for PYQs</h1>

      {branchData ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {Object.keys(branchData).map((uniKey) => (
            <Link
              key={uniKey}
              to={`/study-material/${branch}/pyq/${uniKey}`}
              className="glass-card robotic-btn"
            >
              <div style={{ fontSize: "2rem" }}>🎓</div>
              <h3>{branchData[uniKey].name}</h3>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-card" style={{marginTop: '30px', padding: '40px'}}>
           <h3>Sorry, no question papers found for this branch yet.</h3>
        </div>
      )}
    </div>
  );
}