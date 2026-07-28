import { useParams, Link } from 'react-router-dom';
import SelectionCard from '../../components/result/SelectionCard';
import { resultData } from '../../data/resultData';
import '../StudyMaterial.css';

export default function SemesterSelectionPage() {
  const { branch, university, course } = useParams();
  const courseData = resultData[university]?.courses[course];

  if (!courseData) return <div className="study-page"><h1>Course not found</h1></div>;

  return (
    <div className="study-page">
      <Link to={`/study-material/${branch}/result/${university}`} className="robotic-btn back-btn">
        ← Back to Course Selection
      </Link>
      <h1>Select Semester for {courseData.name}</h1>
      <div className="semester-grid">
        {Object.keys(courseData.semesters).map(semKey => (
          <SelectionCard
            key={semKey}
            to={`/study-material/${branch}/result/${university}/${course}/${semKey}`}
            title={`Semester ${semKey}`}
          />
        ))}
      </div>
    </div>
  );
}