import { Link } from 'react-router-dom';
import './ResultCard.css';

function ResultCard({ to, title, icon }) {
  return (
    <Link to={to} className="result-card">
      <span className="result-card-icon">{icon}</span>
      <h3 className="result-card-title">{title}</h3>
    </Link>
  );
}

export default ResultCard;
