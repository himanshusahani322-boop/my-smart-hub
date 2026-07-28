import { useParams } from 'react-router-dom';
import ResultCard from '../../components/result/ResultCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultCoursePage() {
  const { branch, university } = useParams();
  const universityData = resultData[university];

  if (!universityData) return <div className="study-material-page"><h1>University not found</h1></div>;

  return (
    <div className="study-material-page">
      <h1>Select Course for {universityData.name}</h1>
      <div className="study-grid">
        {Object.keys(universityData.courses).map(courseKey => (
          <ResultCard key={courseKey} to={`/study-material/${branch}/result/${university}/${courseKey}`} title={universityData.courses[courseKey].name} icon="📚" />
        ))}
      </div>
    </div>
  );
}

export default ResultCoursePage;