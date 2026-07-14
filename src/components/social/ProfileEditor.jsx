import { Camera, Sparkles } from "lucide-react";

function ProfileEditor({ profile, onChange, onAvatarUpload, onSave, onCancel }) {
  return (
    <section className="profile-editor-shell" aria-label="Edit profile section">
      <div className="panel-card large">
        <div className="panel-header">
          <h2>Edit profile</h2>
          <button type="button" className="ghost-btn small" onClick={onCancel}>
            Close
          </button>
        </div>

        <div className="profile-editor-grid">
          <div className="panel-card inner-card">
            <div className="panel-header">
              <h3>Identity</h3>
              <Camera size={16} />
            </div>
            <div className="profile-preview">
              <div
                className="avatar large"
                style={{
                  backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
              </div>
              <label className="upload-field">
                <span>Upload profile photo</span>
                <input type="file" accept="image/*" onChange={(event) => onAvatarUpload(event, "photoUrl")} />
              </label>
              <label className="upload-field">
                <span>Upload cover image</span>
                <input type="file" accept="image/*" onChange={(event) => onAvatarUpload(event, "coverImage")} />
              </label>
              <input
                value={profile.photoUrl}
                onChange={(event) => onChange({ ...profile, photoUrl: event.target.value })}
                placeholder="Or paste profile photo URL"
              />
              <input
                value={profile.coverImage}
                onChange={(event) => onChange({ ...profile, coverImage: event.target.value })}
                placeholder="Or paste cover image URL"
              />
            </div>
            <input value={profile.name} onChange={(event) => onChange({ ...profile, name: event.target.value })} placeholder="Full name" />
            <input value={profile.username} onChange={(event) => onChange({ ...profile, username: event.target.value })} placeholder="Username" />
            <input value={profile.role} onChange={(event) => onChange({ ...profile, role: event.target.value })} placeholder="Role or headline" />
            <textarea value={profile.bio} onChange={(event) => onChange({ ...profile, bio: event.target.value })} placeholder="Short bio" />
          </div>

          <div className="panel-card inner-card">
            <div className="panel-header">
              <h3>Details</h3>
              <Sparkles size={16} />
            </div>
            <input value={profile.location} onChange={(event) => onChange({ ...profile, location: event.target.value })} placeholder="Location" />
            <input value={profile.website} onChange={(event) => onChange({ ...profile, website: event.target.value })} placeholder="Website" />
            <textarea
              value={profile.links.join("\n")}
              onChange={(event) => onChange({ ...profile, links: event.target.value.split(/\n+/).filter(Boolean) })}
              placeholder="Links (one per line)"
            />
            <textarea
              value={profile.skills.join(", ")}
              onChange={(event) => onChange({ ...profile, skills: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })}
              placeholder="Skills (comma separated)"
            />
            <textarea
              value={profile.interests.join(", ")}
              onChange={(event) => onChange({ ...profile, interests: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })}
              placeholder="Interests (comma separated)"
            />
            <div className="inline-toggle-row">
              <label>
                <input
                  type="checkbox"
                  checked={profile.privacy.profileVisible}
                  onChange={(event) => onChange({ ...profile, privacy: { ...profile.privacy, profileVisible: event.target.checked } })}
                />
                Public profile
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={profile.privacy.allowMessages}
                  onChange={(event) => onChange({ ...profile, privacy: { ...profile.privacy, allowMessages: event.target.checked } })}
                />
                Allow DMs
              </label>
            </div>
            <label className="inline-toggle-row compact">
              <input
                type="checkbox"
                checked={profile.privacy.showOnline}
                onChange={(event) => onChange({ ...profile, privacy: { ...profile.privacy, showOnline: event.target.checked } })}
              />
              Show online status
            </label>
          </div>
        </div>

        <div className="editor-actions">
          <button type="button" className="ghost-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="hero-cta" onClick={onSave}>
            Save profile
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProfileEditor;
