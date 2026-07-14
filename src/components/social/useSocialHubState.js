import { useCallback, useEffect, useMemo, useState } from "react";
import { loadSocialStore, normalizeSocialProfile, saveSocialStore } from "../../utils/socialDataStore";
import {
  defaultProfile,
  initialPosts,
  initialStories,
  initialConversations,
  initialSuggestedUsers,
  initialNotifications,
  initialAdminItems,
} from "./socialHubData";

const STORAGE_THEME_KEY = "smart_hub_social_theme";
const STORAGE_REMEMBER_KEY = "smart_hub_social_remember";

const emailIsValid = (value) => /\S+@\S+\.\S+/.test(value);

export const useSocialHubState = () => {
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("Feed");
  const [searchTerm, setSearchTerm] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "", remember: true });
  const [authError, setAuthError] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [profile, setProfile] = useState(() => normalizeSocialProfile(defaultProfile));
  const [posts, setPosts] = useState(initialPosts);
  const [likedIds, setLikedIds] = useState([1]);
  const [savedIds, setSavedIds] = useState([2]);
  const [followedUsers, setFollowedUsers] = useState([]);
  const [composer, setComposer] = useState({ text: "", mediaUrl: "", mediaType: "image", location: "", tags: "" });
  const [editingPostId, setEditingPostId] = useState(null);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversationId, setSelectedConversationId] = useState(initialConversations[0].id);
  const [chatInput, setChatInput] = useState("");
  const [notifications, setNotifications] = useState(initialNotifications);
  const [callState, setCallState] = useState({ open: false, mode: "video" });
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [storyViewer, setStoryViewer] = useState({ open: false, activeIndex: 0 });

  useEffect(() => {
    const stored = loadSocialStore();
    setProfile(normalizeSocialProfile({ ...defaultProfile, ...stored.profile }));
    if (stored.posts.length) setPosts(stored.posts);
    if (stored.conversations.length) setConversations(stored.conversations);
    if (stored.notifications.length) setNotifications(stored.notifications);
    if (stored.follows.length) setFollowedUsers(stored.follows);
    setTheme(localStorage.getItem(STORAGE_THEME_KEY) || "light");
    const remembered = localStorage.getItem(STORAGE_REMEMBER_KEY) === "true";
    setIsSignedIn(Boolean(stored.isSignedIn || remembered || stored.profile?.name));
  }, []);

  useEffect(() => {
    saveSocialStore({
      profile,
      posts,
      conversations,
      follows: followedUsers,
      notifications,
      isSignedIn,
      theme,
    });
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [profile, posts, conversations, followedUsers, notifications, isSignedIn, theme]);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) => {
      const haystack = `${post.text} ${post.author} ${post.role} ${post.tag}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [posts, searchTerm]);

  const profileUser = useMemo(
    () => ({
      name: profile.name,
      username: profile.username,
      role: profile.role,
      followers: `${profile.followers}`,
      verified: true,
    }),
    [profile.name, profile.role, profile.username, profile.followers]
  );

  const filteredUsers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const pool = [profileUser, ...initialSuggestedUsers];
    if (!query) return pool;
    return pool.filter((user) => {
      const haystack = `${user.name} ${user.username || ""} ${user.role}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [profileUser, searchTerm]);

  const savedPosts = useMemo(() => posts.filter((post) => savedIds.includes(post.id)), [posts, savedIds]);

  const selectedConversation = useMemo(
    () => conversations.find((item) => item.id === selectedConversationId) || conversations[0],
    [conversations, selectedConversationId]
  );

  const openStory = useCallback((index) => {
    setStoryViewer({ open: true, activeIndex: index });
  }, []);

  const closeStory = useCallback(() => {
    setStoryViewer((current) => ({ ...current, open: false }));
  }, []);

  const nextStory = useCallback(() => {
    setStoryViewer((current) => ({ ...current, activeIndex: Math.min(current.activeIndex + 1, initialStories.length - 1) }));
  }, []);

  const prevStory = useCallback(() => {
    setStoryViewer((current) => ({ ...current, activeIndex: Math.max(current.activeIndex - 1, 0) }));
  }, []);

  const handleAuthSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setAuthError("");
      const email = authForm.email.trim();
      const password = authForm.password.trim();
      const name = authForm.name.trim();

      if (!email || !emailIsValid(email)) {
        setAuthError("Please enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setAuthError("Password must be at least 6 characters.");
        return;
      }

      const nextName = authMode === "register" ? name || "Creator" : profile.name || "Creator";
      const nextUsername = authMode === "register" ? `@${nextName.toLowerCase().replace(/\s+/g, "")}` : profile.username || `@${nextName.toLowerCase().replace(/\s+/g, "")}`;
      setProfile((current) => ({ ...current, name: nextName, username: nextUsername, handle: nextUsername }));
      setIsSignedIn(true);
      if (authForm.remember) {
        localStorage.setItem(STORAGE_REMEMBER_KEY, "true");
      }
      setNotifications((current) => [
        {
          id: Date.now(),
          title: authMode === "login" ? "Welcome back" : "Account created",
          detail: authMode === "login" ? "Secure session restored" : "Your community profile is ready.",
          unread: true,
        },
        ...current,
      ]);
      setAuthForm((current) => ({ ...current, password: "" }));
    },
    [authForm, authMode, profile.name, profile.username]
  );

  const handlePostSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const text = composer.text.trim();
      const url = composer.mediaUrl.trim();
      if (!text && !url) return;

      if (editingPostId) {
        setPosts((current) =>
          current.map((post) =>
            post.id === editingPostId
              ? {
                  ...post,
                  text: text || post.text,
                  mediaUrl: url || post.mediaUrl,
                  mediaType: composer.mediaType || post.mediaType,
                  tag: composer.tags || post.tag,
                  location: composer.location || post.location,
                }
              : post
          )
        );
        setEditingPostId(null);
      } else {
        setPosts((current) => [
          {
            id: Date.now(),
            author: profile.name,
            role: profile.role,
            time: "Just now",
            text,
            likes: 0,
            tag: composer.tags || "Community Update",
            mediaType: composer.mediaType,
            mediaUrl: url || null,
            comments: [],
            shares: 0,
            location: composer.location || profile.location,
          },
          ...current,
        ]);
      }

      setComposer({ text: "", mediaUrl: "", mediaType: "image", location: "", tags: "" });
      setActiveTab("Feed");
    },
    [composer, editingPostId, profile.name, profile.role, profile.location]
  );

  const handleEditPost = useCallback(
    (postId) => {
      const post = posts.find((item) => item.id === postId);
      if (!post) return;
      setComposer({
        text: post.text,
        mediaUrl: post.mediaUrl || "",
        mediaType: post.mediaType || "image",
        location: post.location || "",
        tags: post.tag || "",
      });
      setEditingPostId(postId);
      setActiveTab("Feed");
    },
    [posts]
  );

  const deletePost = useCallback((postId) => {
    setPosts((current) => current.filter((post) => post.id !== postId));
  }, []);

  const toggleLike = useCallback((postId) => {
    setLikedIds((current) => {
      const isLiked = current.includes(postId);
      setPosts((items) =>
        items.map((post) =>
          post.id === postId
            ? { ...post, likes: Math.max(post.likes + (isLiked ? -1 : 1), 0) }
            : post
        )
      );
      return isLiked ? current.filter((id) => id !== postId) : [...current, postId];
    });
  }, []);

  const toggleSave = useCallback((postId) => {
    setSavedIds((current) =>
      current.includes(postId) ? current.filter((id) => id !== postId) : [...current, postId]
    );
  }, []);

  const handleCommentSubmit = useCallback(
    (postId, event) => {
      event.preventDefault();
      const text = (commentDrafts[postId] || "").trim();
      if (!text) return;
      setPosts((current) =>
        current.map((post) =>
          post.id === postId
            ? { ...post, comments: [...(post.comments || []), { author: "You", text }] }
            : post
        )
      );
      setCommentDrafts((current) => ({ ...current, [postId]: "" }));
    },
    [commentDrafts]
  );

  const handleShare = useCallback((postId) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId ? { ...post, shares: (post.shares || 0) + 1 } : post
      )
    );
    setNotifications((current) => [
      {
        id: Date.now(),
        title: "Post shared",
        detail: "Your post reached a wider audience.",
        unread: true,
      },
      ...current,
    ]);
  }, []);

  const handleChatSend = useCallback(
    (event) => {
      event.preventDefault();
      const text = chatInput.trim();
      if (!text) return;
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === selectedConversationId
            ? {
                ...conversation,
                unread: 0,
                messages: [...conversation.messages, { author: "You", text }],
              }
            : conversation
        )
      );
      setChatInput("");
    },
    [chatInput, selectedConversationId]
  );

  const startCall = useCallback((mode) => {
    setCallState({ open: true, mode });
    setActiveTab("Messages");
  }, []);

  const closeCall = useCallback(() => setCallState((current) => ({ ...current, open: false })), []);

  const handleProfileSave = useCallback(() => {
    setShowEditProfile(false);
    setProfile((current) => ({
      ...current,
      username: current.username.startsWith("@") ? current.username : `@${current.username}`,
      handle: current.handle || current.username,
    }));
    setNotifications((current) => [
      {
        id: Date.now(),
        title: "Profile updated",
        detail: "Your profile details were saved successfully.",
        unread: true,
      },
      ...current,
    ]);
  }, []);

  const toggleFollowUser = useCallback((username) => {
    setFollowedUsers((current) =>
      current.includes(username) ? current.filter((item) => item !== username) : [...current, username]
    );
  }, []);

  const handleAvatarUpload = useCallback((event, field) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile((current) => ({ ...current, [field]: reader.result }));
    };
    reader.readAsDataURL(file);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((current) => current.map((item) => ({ ...item, unread: false })));
  }, []);

  const deleteNotification = useCallback((id) => {
    setNotifications((current) => current.filter((item) => item.id !== id));
  }, []);

  const handleSignOut = useCallback(() => {
    setIsSignedIn(false);
    localStorage.removeItem(STORAGE_REMEMBER_KEY);
  }, []);

  const toggleTheme = useCallback(() => setTheme((current) => (current === "light" ? "dark" : "light")), []);

  const socialStory = useMemo(
    () => initialStories.map((story) => ({
      ...story,
      viewed: story.id === initialStories[storyViewer.activeIndex]?.id,
    })),
    [storyViewer.activeIndex]
  );

  return {
    theme,
    activeTab,
    searchTerm,
    authMode,
    authForm,
    authError,
    isSignedIn,
    profile,
    posts,
    likedIds,
    savedIds,
    followedUsers,
    composer,
    editingPostId,
    commentDrafts,
    conversations,
    selectedConversation,
    chatInput,
    notifications,
    callState,
    showEditProfile,
    showSettings,
    storyViewer,
    socialStory,
    filteredPosts,
    filteredUsers,
    savedPosts,
    initialAdminItems,
    initialStories,
    setActiveTab,
    setSearchTerm,
    setAuthMode,
    setAuthForm,
    setAuthError,
    setProfile,
    setComposer,
    setCommentDrafts,
    setSelectedConversationId,
    setChatInput,
    setShowEditProfile,
    setShowSettings,
    openStory,
    closeStory,
    nextStory,
    prevStory,
    handleAuthSubmit,
    handlePostSubmit,
    handleEditPost,
    deletePost,
    toggleLike,
    toggleSave,
    handleCommentSubmit,
    handleShare,
    handleChatSend,
    startCall,
    closeCall,
    handleProfileSave,
    toggleFollowUser,
    handleAvatarUpload,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    handleSignOut,
    toggleTheme,
  };
};
