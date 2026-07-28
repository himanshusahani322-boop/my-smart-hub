import { useParams, useNavigate } from 'react-router-dom';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultDisplayPage() {
  const { university, course, semester } = useParams();
  const navigate = useNavigate();
  const semesterData = resultData[university]?.courses[course]?.semesters[semester];

  if (!semesterData) return <div className="study-material-page"><h1>Result not found</h1></div>;

  const hasResult = semesterData.url && semesterData.url.trim() !== '';

  return (
    <div className="study-page">
       <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1>{semesterData.name} Result</h1>
      <div className="glass-card">
        <p>{hasResult ? 'Result is available.' : 'Result Not Available Yet'}</p>
        <a href={hasResult ? semesterData.url : undefined}
           target="_blank"
           rel="noopener noreferrer"
           className={`robotic-btn ${!hasResult ? 'disabled' : ''}`}
           aria-disabled={!hasResult}>
          {hasResult ? '✅ View Result' : 'Result Not Available'}
        </a>
      </div>
    </div>
  );
}

export default ResultDisplayPage;