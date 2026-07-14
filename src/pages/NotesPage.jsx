import { useMemo, useState } from "react";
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
  const [selectedNote, setSelectedNote] = useState(defaultNotes[0]);

  const notes = useMemo(() => {
    return defaultNotes.map((note, index) => ({
      ...note,
      title: `${branch || "Branch"} ${note.topic} ${index + 1}`,
      topic: note.topic,
    }));
  }, [branch]);

  const previewUrl = selectedNote?.pdfUrl || notes[0]?.pdfUrl;

  return (
    <div className="study-page">
      <Link to={`/study-material/${branch}`} className="robotic-btn back-btn">
        ← Back to Study Material
      </Link>

      <div className="glass-card">
        <h1>{branch ? `${branch} Handwritten Notes` : "Handwritten Notes"}</h1>
        <p>Browse the predefined handwritten notes collection and preview each PDF directly in the browser.</p>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <button
            type="button"
            key={note.id}
            className={`note-card ${selectedNote?.id === note.id ? "active" : ""}`}
            onClick={() => setSelectedNote(note)}
          >
            <span className="note-icon">📘</span>
            <strong>{note.title}</strong>
            <span>{note.topic}</span>
          </button>
        ))}
      </div>

      <div className="pdf-preview">
        <div className="pdf-header">
          <strong>{selectedNote ? selectedNote.title : "PDF Preview"}</strong>
          <span>In-browser viewer</span>
        </div>
        {previewUrl ? <iframe title="note-preview" src={previewUrl} /> : <p className="empty-state">Select a note to view its PDF.</p>}
      </div>
    </div>
  );
}