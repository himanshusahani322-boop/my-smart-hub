import { useParams, useNavigate, Link } from "react-router-dom";
import { pyqData } from "../../data/pyqData";
import "../../pages/StudyMaterial.css";

export default function PyqCoursePage() {
  const { branch, university } = useParams();
  const navigate = useNavigate();

  const normalizedBranch = branch.toLowerCase().replace(/\s+/g, '-');
  const universityData = pyqData[normalizedBranch]?.[university];

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="study-page">
      <button className="robotic-btn back-btn" onClick={handleBack}>
        ← Back
      </button>

      <div className="study-hero">
        <div className="study-pill">Courses</div>
        <h1>{universityData?.name ? `${universityData.name} – Select Course` : "Select Course"}</h1>
        <p className="study-subtitle">Pick a course to view the available semester papers.</p>
      </div>

      {universityData ? (
        <div className="study-card-grid">
          {Object.keys(universityData.courses).map((courseKey) => (
            <Link
              key={courseKey}
              to={`/study-material/${branch}/pyq/${university}/${courseKey}`}
              className="glass-card study-card-link"
            >
              <div className="card-icon">📚</div>
              <div>
                <h3>{universityData.courses[courseKey].name}</h3>
                <p>Open semester-wise question papers.</p>
              </div>
              <span className="card-arrow">→</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="study-empty">
          <div className="empty-icon">📘</div>
          <h3>Sorry, no courses found for this university yet.</h3>
          <p>More resources will appear here as they are added.</p>
        </div>
      )}
    </div>
  );
}
