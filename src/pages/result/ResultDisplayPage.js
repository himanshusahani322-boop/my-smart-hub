import { useParams, useNavigate } from 'react-router-dom';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultDisplayPage() {
  const { university, course, semester } = useParams();
  const navigate = useNavigate();

  const universityInfo = resultData[university];
  const courseInfo = universityInfo?.courses[course];

  let displayTitle = '';
  let resultUrl = '';
  let resultStatus = '';

  if (!universityInfo || !courseInfo) {
    return <div className="study-page"><h1>Result not found</h1></div>;
  }

  if (semester) {
    const semesterInfo = courseInfo?.semesters?.[semester];
    if (!semesterInfo) {
      return <div className="study-page"><h1>Semester result not found</h1></div>;
    }
    displayTitle = `${semesterInfo.name} Result`;
    resultUrl = semesterInfo.url;
    resultStatus = resultUrl && resultUrl.trim() !== '' ? 'Result is available.' : 'Result Not Available Yet';
  } else {
    // Direct course result
    displayTitle = `${courseInfo.name} Result`;
    resultUrl = courseInfo.url;
    resultStatus = resultUrl && resultUrl.trim() !== '' ? 'Result is available.' : 'Result Not Available Yet';
  }

  const hasResult = resultUrl && resultUrl.trim() !== '';

  return (
    <div className="study-page">
       <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1>{displayTitle}</h1>
      <div className="glass-card">
        <p>University: {universityInfo.name}</p>
        <p>Course: {courseInfo.name}</p>
        <p>Status: {resultStatus}</p>
        <a href={hasResult ? resultUrl : undefined}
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

export default ResultDisplayPage;
