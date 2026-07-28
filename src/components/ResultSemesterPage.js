import { useParams } from 'react-router-dom';
import ResultCard from '../../components/result/ResultCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

function ResultSemesterPage() {
  const { branch, university, course } = useParams();
  const courseData = resultData[university]?.courses[course];

  if (!courseData) return <div className="study-material-page"><h1>Course not found</h1></div>;

  return (
    <div className="study-material-page">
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

export default ResultSemesterPage;