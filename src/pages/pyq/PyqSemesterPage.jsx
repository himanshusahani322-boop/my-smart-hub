import { useParams, useNavigate } from "react-router-dom";
import { pyqData } from "../../data/pyqData";
import "../../pages/StudyMaterial.css";

export default function PyqSemesterPage() {
  const { branch, university, course } = useParams();
  const navigate = useNavigate();

  const normalizedBranch = branch.toLowerCase().replace(/\s+/g, '-');
  const courseData = pyqData[normalizedBranch]?.[university]?.courses[course];

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="study-page">
      <button className="robotic-btn back-btn" onClick={handleBack}>
        ← Back
      </button>

      <div className="study-hero">
        <div className="study-pill">Semester Papers</div>
        <h1>{courseData?.name ? `${courseData.name} – Select Semester` : "Select Semester"}</h1>
        <p className="study-subtitle">Choose a semester to open the linked question paper instantly.</p>
      </div>

      {courseData ? (
        <div className="semester-grid">
          {Object.keys(courseData.semesters).map((semKey) => (
            <a
              key={semKey}
              href={courseData.semesters[semKey]}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card study-card-link"
            >
              <div className="card-icon">📝</div>
              <div>
                <h3>Semester {semKey}</h3>
                <p>Open the collected question paper.</p>
              </div>
              <span className="card-arrow">↗</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="study-empty">
          <div className="empty-icon">🗂️</div>
          <h3>Sorry, no semesters found for this course yet.</h3>
          <p>Try another course or return later for updated papers.</p>
        </div>
      )}
    </div>
  );
}
