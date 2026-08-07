import { useParams } from 'react-router-dom';
import SelectionCard from '../../components/result/SelectionCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

export default function UniversitySelectionPage() {
  const { branch } = useParams();

  return (
    <div className="study-page">
      <div className="study-hero">
        <div className="study-pill">Result Portal</div>
        <h1>Select University</h1>
        <p className="study-subtitle">Choose a university to explore its available courses and result pages.</p>
      </div>
      <div className="study-grid">
        {Object.keys(resultData).map(uniKey => (
          <SelectionCard
            key={uniKey}
            to={`/study-material/${branch}/result/${uniKey}`}
            title={resultData[uniKey].name}
            icon="🎓"
          />
        ))}
      </div>
    </div>
  );
}