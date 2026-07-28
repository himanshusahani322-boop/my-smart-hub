import { useParams, useNavigate } from 'react-router-dom';
import ResultCard from '../../components/result/ResultCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultSemesterPage() {
  const { branch, university, course } = useParams();
  const navigate = useNavigate();
  const courseData = resultData[university]?.courses[course];
  const universityData = resultData[university];

  if (!courseData || !universityData) return <div className="study-page"><h1>Course not found</h1></div>;

  // If the course has semesters, show the semester selection grid
  if (courseData.semesters) {
    return (
      <div className="study-page">
         <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>Select Semester for {courseData.name}</h1>
        <div className="semester-grid">
          {Object.keys(courseData.semesters).map(semKey => (
            <ResultCard
              key={semKey}
              to={`/study-material/${branch}/result/${university}/${course}/${semKey}`}
              title={`Semester ${semKey}`}
            />
          ))}
        </div>
      </div>
    );
  }

  // If the course has a direct URL, display the result directly
  const hasResult = courseData.url && courseData.url.trim() !== '';

  return (
    <div className="study-page">
       <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1>{courseData.name} Result</h1>
      <div className="glass-card">
        <p>University: {universityData.name}</p>
        <p>Course: {courseData.name}</p>
        <p>Status: {hasResult ? 'Result is available.' : 'Result Not Available Yet'}</p>
        <a href={hasResult ? courseData.url : undefined}
           target="_blank"
           rel="noopener noreferrer"
           className={`robotic-btn ${!hasResult ? 'disabled' : ''}`}
           onClick={(e) => !hasResult && e.preventDefault()}
           style={{pointerEvents: !hasResult ? 'none' : 'auto', opacity: !hasResult ? 0.5 : 1}}
           >
          {hasResult ? 'View Result' : 'Result Not Available'}
        </a>
      </div>
    </div>
  );
}

export default ResultSemesterPage;

