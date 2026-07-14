import { Moon, Pencil, Settings, Sun } from "lucide-react";
import { Link } from "react-router-dom";

function ProfilePanel({ profile, theme, showSettings, onToggleSettings, onToggleTheme, onOpenEditProfile, onSignOut }) {
  return (
    <section className="socialhub-hero">
      <div className="socialhub-card">
        <button type="button" className="profile-settings-btn" onClick={onToggleSettings} aria-label="Open profile settings">
          <Settings size={18} />
        </button>

        {showSettings && (
          <div className="settings-menu" role="menu">
            <button type="button" onClick={onOpenEditProfile} role="menuitem">
              <Pencil size={16} /> Edit Profile
            </button>
            <button type="button" onClick={onToggleTheme} role="menuitem">
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />} {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            <button type="button" onClick={onSignOut} role="menuitem">
              🚪 Sign Out
            </button>
          </div>
        )}

        <div className="profile-top">
          <div
            className="avatar"
            style={{
              backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-label="Profile avatar"
          >
            {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
          </div>

          <div>
            <span className="section-kicker">Premium Social Workspace</span>
            <h1>{profile.name}</h1>
            <p>{profile.role}</p>
            <p className="profile-handle">{profile.username}</p>
          </div>
        </div>

        <p className="profile-summary">{profile.bio}</p>

        <div className="hero-actions">
          <Link to="/" className="hero-cta">
            Back to Home
          </Link>
          <button type="button" className="hero-cta secondary" onClick={onOpenEditProfile}>
            <Pencil size={16} /> Edit Profile
          </button>
          <button type="button" className="hero-cta secondary" onClick={onToggleTheme}>
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />} {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </div>
      </div>

      <div className="socialhub-stats">
        <div>
          <strong>{profile.followers.toLocaleString()}</strong>
          <span>Followers</span>
        </div>
        <div>
          <strong>{profile.following.toLocaleString()}</strong>
          <span>Following</span>
        </div>
        <div>
          <strong>24</strong>
          <span>Active Rooms</span>
        </div>
        <div>
          <strong>98%</strong>
          <span>Engagement</span>
        </div>
      </div>
    </section>
  );
}

export default ProfilePanel;
