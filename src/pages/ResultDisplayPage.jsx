import { useParams, useNavigate } from 'react-router-dom';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

export default function ResultDisplayPage() {
  const { university, course, semester } = useParams();
  const navigate = useNavigate();

  const universityData = resultData[university];
  const courseData = universityData?.courses[course];
  const semesterData = courseData?.semesters[semester];

  if (!semesterData) return <div className="study-page"><h1>Result not found</h1></div>;

  const hasResult = semesterData.url && semesterData.url.trim() !== '';

  return (
    <div className="study-page">
      <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
        ← Back to Semester Selection
      </button>
      <h1>{semesterData.name} Result</h1>
      <div className="glass-card">
        <h2>{universityData.name} - {courseData.name}</h2>
        <p>Status: {hasResult ? 'Available' : 'Not Available Yet'}</p>
        <a
          href={hasResult ? semesterData.url : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`robotic-btn ${!hasResult ? 'disabled' : ''}`}
          aria-disabled={!hasResult}
        >
          {hasResult ? 'View Result' : 'Result Not Available'}
        </a>
      </div>
    </div>
  );
}