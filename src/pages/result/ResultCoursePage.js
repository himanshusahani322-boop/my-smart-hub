import { useParams, useNavigate } from 'react-router-dom';
import ResultCard from '../../components/result/ResultCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultCoursePage() {
  const { branch, university } = useParams();
  const navigate = useNavigate();
  const universityData = resultData[university];

  if (!universityData) return <div className="study-page"><h1>University not found</h1></div>;

  return (
    <div className="study-page">
       <button className="robotic-btn back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h1>Select Course for {universityData.name}</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {Object.keys(universityData.courses).map(courseKey => {
          const courseItem = universityData.courses[courseKey];
          const toPath = courseItem.url
            ? `/study-material/${branch}/result/${university}/${courseKey}` // Direct link to display page for course
            : `/study-material/${branch}/result/${university}/${courseKey}`; // Link to semester page
          return (
            <ResultCard key={courseKey} to={toPath} title={courseItem.name} icon="📚" />
          );
        })}
      </div>
    </div>
  );
}

export default ResultCoursePage;

