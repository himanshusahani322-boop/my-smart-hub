import { Link } from 'react-router-dom';
import '../../pages/StudyMaterial.css';

export default function SelectionCard({ to, title, icon }) {
  return (
    <Link to={to} className="glass-card robotic-btn">
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      <h3>{title}</h3>
    </Link>
  );
}