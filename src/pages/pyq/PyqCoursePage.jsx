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

      <h1>{universityData?.name} – Select Course</h1>

      {universityData ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {Object.keys(universityData.courses).map((courseKey) => (
            <Link
              key={courseKey}
              to={`/study-material/${branch}/pyq/${university}/${courseKey}`}
              className="glass-card robotic-btn"
            >
              <div style={{ fontSize: "2rem" }}>📚</div>
              <h3>{universityData.courses[courseKey].name}</h3>
            </Link>
          ))}
        </div>
      ) : (
         <div className="glass-card" style={{marginTop: '30px', padding: '40px'}}>
           <h3>Sorry, no courses found for this university yet.</h3>
        </div>
      )}
    </div>
  );
}
