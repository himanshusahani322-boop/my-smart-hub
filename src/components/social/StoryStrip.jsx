import { memo } from "react";

function StoryStrip({ stories, onOpenStory }) {
  return (
    <section className="story-strip" aria-label="User stories">
      {stories.map((story, index) => (
        <button
          type="button"
          className="story-card"
          key={story.id}
          onClick={() => onOpenStory(index)}
          aria-label={`View ${story.name} story`}
        >
          <div className="story-avatar">{story.name.charAt(0)}</div>
          <div>
            <strong>{story.name}</strong>
            <p>{story.label}</p>
          </div>
          <span className={`story-status ${story.online ? "online" : ""}`}>{story.online ? "Live" : "24h"}</span>
        </button>
      ))}
    </section>
  );
}

export default memo(StoryStrip);
