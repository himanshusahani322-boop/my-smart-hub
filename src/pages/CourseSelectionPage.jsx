import { useParams, Link } from 'react-router-dom';
import SelectionCard from '../../components/result/SelectionCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

export default function CourseSelectionPage() {
  const { branch, university } = useParams();
  const universityData = resultData[university];

  if (!universityData) return <div className="study-page"><h1>University not found</h1></div>;

  return (
    <div className="study-page">
      <Link to={`/study-material/${branch}/result`} className="robotic-btn back-btn">
        ← Back to University Selection
      </Link>
      <h1>Select Course for {universityData.name}</h1>
      <div className="study-grid">
        {Object.keys(universityData.courses).map(courseKey => (
          <SelectionCard
            key={courseKey}
            to={`/study-material/${branch}/result/${university}/${courseKey}`}
            title={universityData.courses[courseKey].name}
            icon="📚"
          />
        ))}
      </div>
    </div>
  );
}