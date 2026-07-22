import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import handwrittenNotesByBranch from "../data/handwrittenNotes";
import "./StudyMaterial.css";

export default function PdfViewerPage() {
  const { branch, noteId } = useParams();
  const notes = handwrittenNotesByBranch[branch?.toLowerCase()] || handwrittenNotesByBranch.general;

  const selectedNote = useMemo(
    () => notes.find((note) => String(note.id) === String(noteId)) || notes[0],
    [notes, noteId]
  );

  return (
    <div className="study-page">
      <Link to={`/study-material/${branch}/notes`} className="robotic-btn back-btn">
        ← Back to Handwritten Notes
      </Link>

      <div className="glass-card">
        <h1>{selectedNote?.title || "Study PDF"}</h1>
        <p>{branch ? `${branch} handwritten note preview` : "Branch handwritten note preview"}</p>
        <a
          className="robotic-btn"
          href={selectedNote?.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Full Screen / Download
        </a>
      </div>

      <div className="pdf-preview">
        {selectedNote?.pdfUrl ? (
          <iframe title={selectedNote?.title} src={selectedNote.pdfUrl} />
        ) : (
          <p className="empty-state">Selected note PDF is unavailable.</p>
        )}
      </div>
    </div>
  );
}
