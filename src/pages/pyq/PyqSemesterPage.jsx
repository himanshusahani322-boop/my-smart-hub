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

      <h1>{courseData?.name} – Select Semester</h1>

      {courseData ? (
        <div className="semester-grid">
          {Object.keys(courseData.semesters).map((semKey) => (
            <a
              key={semKey}
              href={courseData.semesters[semKey]}
              target="_blank"
              rel="noopener noreferrer"
              className="robotic-btn"
            >
              Semester {semKey}
            </a>
          ))}
        </div>
      ) : (
         <div className="glass-card" style={{marginTop: '30px', padding: '40px'}}>
           <h3>Sorry, no semesters found for this course yet.</h3>
        </div>
      )}
    </div>
  );
}
