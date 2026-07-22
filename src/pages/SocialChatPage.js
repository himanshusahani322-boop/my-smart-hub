import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import ChatHub from "../components/social/ChatHub";
import { getUserStorageKey } from "../utils/storageKey";
import { loadSocialStore, normalizeSocialProfile } from "../utils/socialDataStore";
import "./SocialHub.css";

function SocialChatPage() {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "social");
  const [profile, setProfile] = useState(() => normalizeSocialProfile());

  useEffect(() => {
    try {
      const stored = loadSocialStore(storageKey);
      if (stored.profile) {
        setProfile(normalizeSocialProfile(stored.profile));
      }
    } catch (error) {
      console.warn("Unable to restore social profile for chat page:", error);
    }
  }, [storageKey]);

  return (
    <main className="socialhub-page dark">
      <ChatHub currentUser={currentUser} profile={profile} />
    </main>
  );
}

export default SocialChatPage;
