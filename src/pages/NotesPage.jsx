import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import "./StudyMaterial.css";

const defaultNotes = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  title: `Topic ${index + 1}`,
  topic: ["Python", "Java", "SQL", "CSS", "Data Structures", "Networking", "Signals", "Power Systems", "Embedded Systems", "Thermodynamics"][index % 10],
  pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
}));

export default function NotesPage() {
  const { branch } = useParams();

  const notes = useMemo(() => {
    return defaultNotes.map((note, index) => ({
      ...note,
      title: `${branch || "Branch"} ${note.topic} ${index + 1}`,
      topic: note.topic,
    }));
  }, [branch]);

  return (
    <div className="study-page">
      <Link to={`/study-material/${branch}`} className="robotic-btn back-btn">
        ← Back to Study Material
      </Link>

      <div className="study-hero">
        <div className="study-pill">Handwritten Notes</div>
        <h1>{branch ? `${branch} Handwritten Notes` : "Handwritten Notes"}</h1>
        <p className="study-subtitle">
          Browse the predefined handwritten notes collection and preview each PDF directly in the browser.
        </p>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <Link
            key={note.id}
            to={`/study-material/${branch}/notes/${note.id}`}
            className="note-card"
          >
            <span className="note-icon">📘</span>
            <span className="note-meta">{note.topic}</span>
            <strong>{note.title}</strong>
            <span className="note-caption">Tap to preview the PDF</span>
          </Link>
        ))}
      </div>
    </div>
  );
}