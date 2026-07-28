import { useParams } from 'react-router-dom';
import ResultCard from '../../components/result/ResultCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultUniversityPage() {
  const { branch } = useParams();

  return (
    <div className="study-page">
      <h1>Select University</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {Object.keys(resultData).map(uniKey => (
          <ResultCard key={uniKey} to={`/study-material/${branch}/result/${uniKey}`} title={resultData[uniKey].name} icon="🎓" />
        ))}
      </div>
    </div>
  );
}

export default ResultUniversityPage;
