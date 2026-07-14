import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";

function AdminPanel({ profile, adminItems }) {
  return (
    <section className="tab-panel admin-grid" aria-label="Admin dashboard section">
      <div className="panel-card">
        <div className="panel-header">
          <h2>Moderation queue</h2>
          <ShieldCheck size={16} />
        </div>
        <div className="admin-list">
          {adminItems.map((item) => (
            <div className={`admin-item ${item.tone}`} key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h2>Privacy insights</h2>
          <Lock size={16} />
        </div>
        <ul className="thought-list">
          <li>Your profile is {profile.privacy.profileVisible ? "public" : "private"} to new visitors.</li>
          <li>{profile.privacy.allowMessages ? "Direct messaging is enabled" : "Direct messaging disabled"} for trusted connections.</li>
          <li>{profile.privacy.showOnline ? "Online presence is visible" : "Online presence is hidden"} for your audience.</li>
        </ul>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h2>Community health</h2>
          <CheckCircle2 size={16} />
        </div>
        <p className="panel-note">Your modular social workspace is prepared for enterprise rollout with accessible navigation, responsive layouts, and polished interactions.</p>
      </div>
    </section>
  );
}

export default AdminPanel;
