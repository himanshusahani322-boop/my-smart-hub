import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUserStorageKey } from "../utils/storageKey";
import { loadSocialStore, normalizeSocialProfile } from "../utils/socialDataStore";
import AdminPanel from "../components/social/AdminPanel";
import "./SocialHub.css";

const initialAdminItems = [
  { title: "Reported content", value: "6 pending", tone: "warning" },
  { title: "Community health", value: "94% safe", tone: "good" },
  { title: "Flagged accounts", value: "2 reviewed", tone: "neutral" },
];

function SocialAdminPage() {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "social");
  const [profile, setProfile] = useState(() => normalizeSocialProfile());
  const [adminItems, setAdminItems] = useState(initialAdminItems);

  useEffect(() => {
    try {
      const stored = loadSocialStore(storageKey);
      if (stored.profile) {
        setProfile(normalizeSocialProfile(stored.profile));
      }
      if (stored.adminItems?.length) {
        setAdminItems(stored.adminItems);
      }
    } catch (error) {
      console.warn("Unable to restore social admin data:", error);
    }
  }, [storageKey]);

  return (
    <main className="socialhub-page dark">
      <section className="socialhub-hero">
        <div className="socialhub-card">
          <div className="profile-top">
            <div className="avatar" style={{ backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}>
              {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
            </div>
            <div>
              <span className="section-kicker">Social Admin</span>
              <h1>{profile.name || "Social Admin"}</h1>
              <p>Manage moderation, privacy insights, and community health from a dedicated admin workspace.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tab-panel">
        <AdminPanel profile={profile} adminItems={adminItems} />
      </section>
    </main>
  );
}

export default SocialAdminPage;
