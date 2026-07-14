import { ArrowLeft, ArrowRight, X } from "lucide-react";

function StoryViewer({ stories, activeIndex, onClose, onNext, onPrevious }) {
  const activeStory = stories[activeIndex] || stories[0];
  if (!activeStory) return null;

  return (
    <section className="story-viewer" aria-label="Story viewer">
      <div className="story-viewer-backdrop" onClick={onClose} />
      <div className="story-viewer-card">
        <div className="story-viewer-header">
          <div>
            <strong>{activeStory.name}</strong>
            <p>{activeStory.label}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close story viewer">
            <X size={18} />
          </button>
        </div>
        <div className="story-viewer-media">
          <img src={activeStory.mediaUrl} alt={`${activeStory.name} story`} />
        </div>
        <div className="story-controls">
          <button type="button" onClick={onPrevious} disabled={activeIndex === 0}>
            <ArrowLeft size={16} /> Previous
          </button>
          <button type="button" onClick={onNext} disabled={activeIndex >= stories.length - 1}>
            Next <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default StoryViewer;
