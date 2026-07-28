import { useParams } from 'react-router-dom';
import SelectionCard from '../../components/result/SelectionCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

export default function UniversitySelectionPage() {
  const { branch } = useParams();

  return (
    <div className="study-page">
      <h1>Select University</h1>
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