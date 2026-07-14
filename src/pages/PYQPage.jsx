import { useState } from "react";
import { useParams } from "react-router-dom";
import rgpvLinks from "../data/rgpvLinks";
import "./StudyMaterial.css";

export default function PYQPage() {
  const { branch } = useParams();
  const [step, setStep] = useState(1);

  const links = rgpvLinks[branch.toLowerCase()]?.btech || {};

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      window.history.back();
    }
  };

  return (
    <div className="study-page">
      <button className="robotic-btn back-btn" onClick={handleBack}>
        ← Back
      </button>

      <h1>{branch} – Previous Year Question Papers</h1>

      {step === 1 && (
        <div className="glass-card">
          <button className="robotic-btn" onClick={() => setStep(2)}>
            RGPV
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="glass-card">
          <button className="robotic-btn" onClick={() => setStep(3)}>
            B.Tech
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="semester-grid">
          {Object.keys(links).map((sem) => (
            <a
              key={sem}
              href={links[sem]}
              target="_blank"
              rel="noopener noreferrer"
              className="robotic-btn"
            >
              Semester {sem}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}