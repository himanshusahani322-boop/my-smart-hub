import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getApp } from "firebase/app";
import { getFirestore, collection, query, orderBy, onSnapshot, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getStorage, ref as storageReference, uploadBytesResumable, getDownloadURL } from "firebase/storage";

import {
  Bell,
  Bookmark,
  CheckCircle2,
  FileText,
  ImagePlus,
  MoreHorizontal,
  Paperclip,
  Search,
  Send,
  Smile,
  Star,
  Video,
  Mic,
  Plus,
  Users,
} from "lucide-react";
import "./ChatHub.css";
import { getSocialSocket } from "./socialSocket";
import VoiceVisualizer from './VoiceVisualizer';
import MediaViewer from './MediaViewer';
import MessageActions from "./messages/MessageActions";
import ReplyPreview from "./messages/ReplyPreview";
import ReactionPicker from "./messages/ReactionPicker";
import EditHistory from "./messages/EditHistory";

const emojiCategories = [
  {
    title: "Smileys",
    icons: ["😀", "😂", "🥰", "😎", "🤩", "😍", "😉", "😁", "😇", "🙌", "😅", "🥳", "😜", "🤪", "😴"],
  },
  {
    title: "Activity",
    icons: ["🔥", "💬", "🎉", "🚀", "✨", "⭐", "⚡", "🎧", "🎯", "🏆", "💡", "⚽", "🎵", "🎮", "🏅"],
  },
  {
    title: "Objects",
    icons: ["📎", "📁", "📷", "🎥", "🎵", "🖼️", "📄", "📦", "📌", "🔒", "🧠", "⌚", "🧳", "📱", "💻"],
  },
];

const gifPool = [
  {
    id: "gif-aurora",
    title: "Aurora",
    src: "https://media.giphy.com/media/3o7aD2saalBwwHnGS4/giphy.gif",
    tags: ["travel", "night", "fun"],
  },
  {
    id: "gif-celebrate",
    title: "Celebrate",
    src: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
    tags: ["party", "celebrate", "confetti"],
  },
  {
    id: "gif-spark",
    title: "Spark",
    src: "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif",
    tags: ["energy", "spark", "wow"],
  },
  {
    id: "gif-rocket",
    title: "Rocket",
    src: "https://media.giphy.com/media/3o6ZtpxSZbQ2zIKPwA/giphy.gif",
    tags: ["launch", "growth", "rocket"],
  },
];

const createStickerSvg = (accent, label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140"><rect width="140" height="140" rx="28" fill="#0f172a"/><circle cx="70" cy="58" r="34" fill="${accent}" opacity="0.9"/><rect x="36" y="98" width="68" height="14" rx="7" fill="#f8fafc" opacity="0.9"/><text x="70" y="118" font-size="18" text-anchor="middle" fill="#f8fafc">${label}</text></svg>`)}`;

const stickerCategories = [
  {
    title: "Reactions",
    stickers: [
      { id: "sticker-3", title: "Thumbs Up", src: createStickerSvg("#10b981", "👍"), tags: ["approve", "nice"] },
    ]
  },
  {
    title: "Celebration",
    stickers: [
      { id: "sticker-1", title: "Spark", src: createStickerSvg("#8b5cf6", "✨"), tags: ["spark", "fun"] },
      { id: "sticker-2", title: "Party", src: createStickerSvg("#f59e0b", "🎉"), tags: ["party", "celebrate"] },
      { id: "sticker-4", title: "Rocket", src: createStickerSvg("#38bdf8", "🚀"), tags: ["launch", "growth"] },
    ]
  }
];

const defaultReactions = ["❤️", "👍", "😂", "🔥", "🎉", "👏"];

const defaultUsers = [
  {
    id: "mina",
    name: "Mina Patel",
    username: "@minapatel",
    title: "Community Manager",
    online: true,
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "alex",
    name: "Alex Kim",
    username: "@alexkim",
    title: "Product Designer",
    online: false,
    lastSeen: "2h ago",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "noah",
    name: "Noah Brooks",
    username: "@noahbrooks",
    title: "Growth Strategist",
    online: true,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "sara",
    name: "Sara Lane",
    username: "@saralane",
    title: "Engineering Lead",
    online: false,
    lastSeen: "45m ago",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "jordan",
    name: "Jordan Cruz",
    username: "@jordanc",
    title: "Community Specialist",
    online: true,
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
];

const defaultConversations = [
  {
    id: "chat-1",
    name: "Mina Patel",
    type: "direct",
    avatar: defaultUsers[0].photoUrl,
    online: true,
    pinned: true,
    archived: false,
    unread: 2,
    lastMessage: "That looks amazing — let’s sync after launch.",
    lastSeen: "Online",
    typing: true,
    members: [defaultUsers[0]],
    messages: [
      {
        id: "msg-1",
        author: "Mina Patel",
        text: "Welcome to your new Messenger workspace. This is your first premium chat thread.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 22,
        status: "seen",
        reactions: { "❤️": 1 },
      },
      {
        id: "msg-2",
        author: "You",
        text: "This looks incredible! Love the new layout and realtime flow.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 18,
        status: "seen",
      },
      {
        id: "msg-3",
        author: "Mina Patel",
        text: "I also attached the launch brief. Check the file preview below.",
        type: "file",
        fileName: "social-chat-guide.pdf",
        fileSize: 245000,
        fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        createdAt: Date.now() - 1000 * 60 * 14,
        status: "seen",
      },
      {
        id: "msg-4",
        author: "Mina Patel",
        text: "Typing a new message...",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 6,
        status: "delivered",
      },
    ],
  },
  {
    id: "chat-2",
    name: "Product Launch Team",
    type: "group",
    avatar: null,
    online: true,
    pinned: false,
    archived: false,
    unread: 0,
    lastMessage: "Assets uploaded to the shared folder. Review by EOD.",
    lastSeen: "Active group",
    typing: false,
    members: [defaultUsers[0], defaultUsers[1], defaultUsers[2]],
    messages: [
      {
        id: "msg-11",
        author: "Sara Lane",
        text: "We completed the design handoff. New assets are ready for review.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 85,
        status: "seen",
      },
      {
        id: "msg-12",
        author: "You",
        text: "I uploaded the final slides and the brand kit.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 72,
        status: "delivered",
      },
      {
        id: "msg-13",
        author: "Noah Brooks",
        text: "Thanks! Sharing the deck with the stakeholders now.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 60,
        status: "sent",
      },
    ],
  },
  {
    id: "chat-3",
    name: "Alex Kim",
    type: "direct",
    avatar: defaultUsers[1].photoUrl,
    online: false,
    pinned: false,
    archived: false,
    unread: 0,
    lastMessage: "I’ll turn that concept into the final storyboard tonight.",
    lastSeen: "45m ago",
    typing: false,
    members: [defaultUsers[1]],
    messages: [
      {
        id: "msg-21",
        author: "Alex Kim",
        text: "Can you review the storyboard guidelines by tomorrow?",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 160,
        status: "seen",
      },
      {
        id: "msg-22",
        author: "You",
        text: "Absolutely — I’ll share feedback before noon.",
        type: "text",
        createdAt: Date.now() - 1000 * 60 * 130,
        status: "delivered",
      },
    ],
  },
];

const fileTypeByMime = (mime) => {
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime === "application/pdf") return "pdf";
  if (mime.includes("word") || mime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return "docx";
  if (mime === "application/zip" || mime === "application/x-zip-compressed") return "zip";
  if (mime.startsWith("text/")) return "txt";
  return "file";
};

const formatTime = (value) => {
  const date = new Date(value);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const formatDate = (value) => {
  const date = new Date(value);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) return "Today";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
};

const fileSizeLabel = (size) => {
  if (size > 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  if (size > 1024) return `${Math.round(size / 1024)} KB`;
  return `${size} B`;
};

const createBaseUser = (profile, currentUser) => ({
  id: currentUser?.uid || "guest",
  name: profile?.name || "You",
  username: profile?.username || "@you",
  title: profile?.role || "Workspace Creator",
  online: true,
  photoUrl: profile?.photoUrl || "",
});

const defaultStorageKey = (user) => `smart_hub_chat_${user?.uid || "guest"}`;

const MAX_RECORDING_SECONDS = 120; // 2 minutes

function ChatHub({ currentUser, profile }) {
  const [conversations, setConversations] = useState(() => {
    try {
      const saved = window.localStorage.getItem(defaultStorageKey(currentUser));
      if (saved) {
        const decoded = JSON.parse(saved);
        return Array.isArray(decoded) ? decoded : defaultConversations;
      }
    } catch (error) {
      console.warn("Unable to load chat state:", error);
    }
    return defaultConversations;
  });
  const [activeChatId, setActiveChatId] = useState(conversations[0]?.id || "chat-1");
  const [chatSearch, setChatSearch] = useState("");
  const [messageSearch, setMessageSearch] = useState("");
  const [replyTarget, setReplyTarget] = useState(null);
  const [editMessageId, setEditMessageId] = useState(null);
  const [messageDraft, setMessageDraft] = useState("");
  const [draftAttachments, setDraftAttachments] = useState([]);
  const [recordingState, setRecordingState] = useState("idle");
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [activeMediaTab, setActiveMediaTab] = useState("emoji");
  const [emojiSearch, setEmojiSearch] = useState("");
  const [gifSearch, setGifSearch] = useState("");
  const [stickerSearch, setStickerSearch] = useState("");
  const [emojiSkinTone, setEmojiSkinTone] = useState("default");
  const [recentEmojis, setRecentEmojis] = useState([]);
  const [emojiUsageCounts, setEmojiUsageCounts] = useState({});
  const [recentGifs, setRecentGifs] = useState([]);
  const [recentStickers, setRecentStickers] = useState([]);
  const [favoriteStickers, setFavoriteStickers] = useState([]);
  const [giphyGifs, setGiphyGifs] = useState([]);
  const [, setPickerFocusIndex] = useState(0);
  const [reactionPopupMessageId, setReactionPopupMessageId] = useState(null);
  const [recentReactions, setRecentReactions] = useState(defaultReactions.slice(0, 4));
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupMembers, setGroupMembers] = useState([defaultUsers[0].id]);
  const [groupPhoto, setGroupPhoto] = useState("");
  const [menuMessageId, setMenuMessageId] = useState(null);
  const [renameMode, setRenameMode] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  // eslint-disable-next-line no-unused-vars
  const searchPanel = "chats";
  const [storageOnline, setStorageOnline] = useState(false);
  const [messageLoading, setMessageLoading] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState(20);
  const [isDragging, setIsDragging] = useState(false);
  const [voiceUpload, setVoiceUpload] = useState(null);
  const [audioContext, setAudioContext] = useState(null);
  const [audioSourceNode, setAudioSourceNode] = useState(null);
  const [viewingMedia, setViewingMedia] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  const [viewingHistoryMessage, setViewingHistoryMessage] = useState(null);

  const chatScrollRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const intervalRef = useRef(null);
  const pickerButtonRefs = useRef([]);
  const chunksRef = useRef([]);
  
  const socket = useMemo(() => getSocialSocket(), []);

const localStream = useRef(null);

const peerConnection = useRef(null);
  const activeChat = useMemo(
    () => conversations.find((conversation) => conversation.id === activeChatId) || conversations[0],
    [activeChatId, conversations]
  );
  const storageKey = defaultStorageKey(currentUser);
  const firestoreRef = useRef(null);
  const storageRef = useRef(null);

  useEffect(() => {
    const socket = getSocialSocket();
    const userId = currentUser?.uid || profile?.id || "guest";
    socket.emit("social:join", { userId, name: profile?.name || "Community member" });
    socket.on("social:typing", ({ chatId, typing, name }) => setConversations((current) => current.map((chat) => chat.id === chatId ? { ...chat, typing, typingBy: name } : chat)));
    socket.on("social:message", ({ chatId, message }) => setConversations((current) => current.map((chat) => chat.id === chatId ? { ...chat, messages: [...(chat.messages || []), { ...message, status: "delivered" }], unread: chat.id === activeChatId ? 0 : (chat.unread || 0) + 1 } : chat)));
    return () => { socket.off("social:typing"); socket.off("social:message"); };
  }, [currentUser?.uid, profile?.id, profile?.name, activeChatId]);

  useEffect(() => {
    try {
      const app = getApp();
      const db = getFirestore(app);
      firestoreRef.current = db;
      const collectionQuery = query(collection(db, "socialChats"), orderBy("updatedAt", "desc"));
      const unsubscribe = onSnapshot(
        collectionQuery,
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteConversations = snapshot.docs.map((docSnap) => {
              const data = docSnap.data();
              return {
                id: docSnap.id,
                ...data,
                updatedAt: data.updatedAt?.toMillis?.() || Date.now(),
              };
            });
            setConversations((current) => {
              const merged = [...current];
              remoteConversations.forEach((remote) => {
                const index = merged.findIndex((item) => item.id === remote.id);
                if (index >= 0) {
                  merged[index] = { ...merged[index], ...remote };
                } else {
                  merged.push(remote);
                }
              });
              return merged;
            });
            }
        },
        (error) => {
          console.warn("Realtime chat unavailable:", error);
        }
      );
      return unsubscribe;
    } catch (error) {
      console.warn("ChatHub Firestore init failed:", error);
    }
  }, []);


  useEffect(() => {
    try {
      const app = getApp();
      const storage = getStorage(app);
      storageRef.current = storage;
      setStorageOnline(true);
    } catch (error) {
      console.warn("Storage init failed:", error);
      setStorageOnline(false);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(conversations));
    } catch (error) {
      console.warn("Unable to persist chat state:", error);
    }
  }, [conversations, storageKey]);

  useEffect(() => {
    const fetchTrendingGifs = async () => {
      try {
        const response = await fetch("https://api.giphy.com/v1/gifs/trending?api_key=GIPHY_API_KEY_PLACEHOLDER&limit=25&rating=g");
        const json = await response.json();
        const gifs = json.data.map(gif => ({
            id: gif.id,
            title: gif.title,
            src: gif.images.fixed_height.url,
            tags: gif.title.split(" ").filter(t => t.length > 2)
        }));
        setGiphyGifs(gifs);
      } catch (error) {
        console.warn("Could not fetch trending GIFs", error);
      }
    };

    fetchTrendingGifs();
  }, []);

  useEffect(() => {
    if (!activeChatId && conversations.length) {
      setActiveChatId(conversations[0].id);
    }
  }, [activeChatId, conversations]);

  useEffect(() => {
    if (!chatScrollRef.current) return;
    chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
  }, [activeChatId, activeChat.messages.length, messageLoading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setConversations(current =>
        current.map(chat => ({
          ...chat,
          messages: chat.messages.map(msg => ({ ...msg, isNew: false })),
        }))
      );
    }, 1000);
    return () => clearTimeout(timer);
  }, [conversations]);

  const filteredChats = useMemo(() => {
    const queryText = chatSearch.trim().toLowerCase();
    return conversations
      .filter((conversation) => {
        if (!queryText) return !conversation.archived;
        return [conversation.name, conversation.lastMessage].some((value) =>
          value?.toLowerCase().includes(queryText)
        );
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [chatSearch, conversations]);

  const messageResults = useMemo(() => {
    const queryText = messageSearch.trim().toLowerCase();
    if (!activeChat || !activeChat.messages) return [];
    return activeChat.messages.filter((message) => {
      const textMatch = message.text?.toLowerCase().includes(queryText);
      const fileMatch = message.fileName?.toLowerCase().includes(queryText);
      return queryText ? textMatch || fileMatch : true;
    });
  }, [activeChat, messageSearch]);

  const visibleMessageSlice = useMemo(() => {
    return messageResults.slice(-visibleMessages);
  }, [messageResults, visibleMessages]);

  const groupedMessages = useMemo(() => {
    const groups = [];
    let lastDateLabel = "";
    visibleMessageSlice.forEach((message) => {
      const dateLabel = formatDate(message.createdAt);
      if (dateLabel !== lastDateLabel) {
        groups.push({ type: "divider", label: dateLabel, id: `divider-${dateLabel}` });
        lastDateLabel = dateLabel;
      }
      groups.push(message);
    });
    return groups;
  }, [visibleMessageSlice]);

  const totalUnread = conversations.reduce((sum, conversation) => sum + (conversation.unread || 0), 0);
  const onlineUsers = defaultUsers.filter((user) => user.online);

  const emojiPickerSections = useMemo(() => {
    const normalizedSearch = emojiSearch.trim().toLowerCase();
    const recentSection = recentEmojis.length
      ? [{ title: "Recent", icons: recentEmojis.slice(0, 12) }]
      : [];
    const frequentSection = Object.entries(emojiUsageCounts).length
      ? [
          {
            title: "Frequently used",
            icons: Object.entries(emojiUsageCounts)
              .sort((left, right) => right[1] - left[1])
              .slice(0, 12)
              .map(([emoji]) => emoji),
          },
        ]
      : [];

    const filteredCategories = emojiCategories
      .map((category) => ({
        ...category,
        icons: category.icons.filter((emoji) => !normalizedSearch || emoji.toLowerCase().includes(normalizedSearch)),
      }))
      .filter((category) => category.icons.length);

    return [...recentSection, ...frequentSection, ...filteredCategories];
  }, [emojiSearch, emojiUsageCounts, recentEmojis]);

  const filteredGifs = useMemo(() => {
    const normalizedSearch = gifSearch.trim().toLowerCase();
    const recentSection = recentGifs.length ? recentGifs.slice(0, 4) : [];
    const pool = giphyGifs.length > 0 ? giphyGifs : gifPool; // fallback to gifPool
    const searchResults = pool.filter((gif) => !normalizedSearch || [gif.title, ...gif.tags].some((value) => value.toLowerCase().includes(normalizedSearch)));
    return [...recentSection, ...searchResults].filter((gif, index, array) => array.findIndex((item) => item.id === gif.id) === index);
  }, [gifSearch, recentGifs, giphyGifs]);

  const filteredStickers = useMemo(() => {
    const normalizedSearch = stickerSearch.trim().toLowerCase();
    const recentSection = { title: "Recent", stickers: recentStickers.length ? recentStickers.slice(0, 4) : [] };
    const favoriteSection = { title: "Favorites", stickers: favoriteStickers.length ? favoriteStickers.slice(0, 4) : [] };
    
    if (normalizedSearch) {
      const allStickers = stickerCategories.flatMap(category => category.stickers);
      const searchResults = allStickers.filter((sticker) => [sticker.title, ...sticker.tags].some((value) => value.toLowerCase().includes(normalizedSearch)));
      return [{ title: "Search results", stickers: searchResults }];
    }

    return [recentSection, favoriteSection, ...stickerCategories].filter(section => section.stickers.length > 0);
  }, [favoriteStickers, recentStickers, stickerSearch]);

  const reactionOptions = useMemo(() => Array.from(new Set([...recentReactions, ...defaultReactions])), [recentReactions]);

  const focusPickerButton = useCallback((nextIndex, totalItems) => {
    if (!totalItems) return;
    const safeIndex = (nextIndex + totalItems) % totalItems;
    setPickerFocusIndex(safeIndex);
    pickerButtonRefs.current[safeIndex]?.focus();
  }, []);

  const handlePickerKeyDown = useCallback((event, index, totalItems) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusPickerButton(index + 1, totalItems);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusPickerButton(index - 1, totalItems);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      focusPickerButton(index + 3, totalItems);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusPickerButton(index - 3, totalItems);
    }
  }, [focusPickerButton]);

  useEffect(() => {
    if (!showEmojiPicker) return;
    setPickerFocusIndex(0);
    window.setTimeout(() => {
      pickerButtonRefs.current[0]?.focus();
    }, 0);
  }, [activeChatId, activeMediaTab, emojiSearch, gifSearch, stickerSearch, showEmojiPicker]);

  const updateConversation = async (updatedConversation) => {
    setConversations((current) =>
      current.map((conversation) => (conversation.id === updatedConversation.id ? updatedConversation : conversation))
    );

    if (!firestoreRef.current) return;
    try {
      const chatDoc = doc(firestoreRef.current, "socialChats", updatedConversation.id);
      await setDoc(
        chatDoc,
        {
          ...updatedConversation,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.warn("Unable to sync chat to Firestore:", error);
    }
  };

  const handleSelectConversation = (conversationId) => {
    setActiveChatId(conversationId);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unread: 0, typing: false } : conversation
      )
    );
    setMessageSearch("");
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (!messageDraft.trim() && !draftAttachments.length && !voiceUpload) return;

    const existing = activeChat.messages || [];

    if (editMessageId) {
      const nextMessages = existing.map((message) => {
        if (message.id === editMessageId) {
          const historyRecord = { text: message.text, editedAt: Date.now() };
          const updatedHistory = [...(message.editHistory || []), historyRecord];
          return {
            ...message,
            text: messageDraft.trim(),
            edited: true,
            editHistory: updatedHistory,
          };
        }
        return message;
      });

      const nextConversation = {
        ...activeChat,
        messages: nextMessages,
        lastMessage: `Edited: ${messageDraft.trim()}`,
        unread: 0,
        updatedAt: Date.now(),
      };

      updateConversation(nextConversation);
      getSocialSocket().emit("social:message_edit", { chatId: activeChat.id, messageId: editMessageId, text: messageDraft.trim() });
      setMessageDraft("");
      setEditMessageId(null);
      setMenuMessageId(null);
      return;
    }

    let newMessage;

    if (voiceUpload) {
      if (voiceUpload.state !== 'uploaded') {
        alert("Please wait for the voice message to finish uploading.");
        return;
      }
      newMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        author: "You",
        text: messageDraft.trim() || "",
        type: "voice",
        fileName: voiceUpload.fileName,
        fileSize: voiceUpload.fileSize,
        fileUrl: voiceUpload.remoteUrl,
        createdAt: Date.now(),
        status: "sent",
        reactions: {},
        replyTo: replyTarget ? { author: replyTarget.author, text: replyTarget.text || replyTarget.fileName } : null,
        isNew: true,
      };
    } else {
      newMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        author: "You",
        text: messageDraft.trim() || "",
        type: draftAttachments.length ? draftAttachments[0].type || "file" : "text",
        fileName: draftAttachments[0]?.fileName || undefined,
        fileSize: draftAttachments[0]?.fileSize || undefined,
        fileUrl: draftAttachments[0]?.remoteUrl || draftAttachments[0]?.fileUrl || undefined,
        attachments: draftAttachments.length ? draftAttachments : [],
        createdAt: Date.now(),
        status: "sent",
        reactions: {},
        replyTo: replyTarget ? { author: replyTarget.author, text: replyTarget.text || replyTarget.fileName } : null,
        isNew: true,
      };
    }

    const nextConversation = {
      ...activeChat,
      messages: [...existing, newMessage],
      lastMessage: messageDraft.trim() || voiceUpload?.fileName || draftAttachments[0]?.fileName || "Voice note sent",
      unread: 0,
      updatedAt: Date.now(),
    };

    updateConversation(nextConversation);
    getSocialSocket().emit("social:message", { chatId: activeChat.id, message: newMessage });
    setMessageDraft("");
    setDraftAttachments([]);
    setReplyTarget(null);
    setEditMessageId(null);
    setVoiceUpload(null);
    setRecordingState("idle");
    setRecordingSeconds(0);
    setMenuMessageId(null);
  };


  const handleConversationAction = (conversationId, updates) => {
    const conversation = conversations.find((item) => item.id === conversationId);
    if (!conversation) return;
    updateConversation({ ...conversation, ...updates, updatedAt: Date.now() });
  };

  const handleAttachmentFiles = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

    const attachments = files.map((file) => {
      if (file.size > MAX_FILE_SIZE) {
        alert(`File ${file.name} is too large. Maximum size is 25MB.`);
        return null;
      }
      const type = fileTypeByMime(file.type);
      const previewUrl = URL.createObjectURL(file);
      const attachment = {
        id: `att-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        file,
        type,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: previewUrl,
        remoteUrl: null,
        state: "pending",
        progress: 0,
        error: null,
        task: null,
      };
      return attachment;
    }).filter(Boolean);
    setDraftAttachments((current) => [...current, ...attachments]);
    event.target.value = null;
  };

  const updateAttachmentState = (id, updates) => {
    setDraftAttachments(current =>
      current.map(att => (att.id === id ? { ...att, ...updates } : att))
    );
  };

  const uploadAttachment = useCallback((attachment) => {
    if (!storageRef.current || attachment.state === 'uploading') return;

    updateAttachmentState(attachment.id, { state: 'uploading', error: null });

    const storageKey = `social-uploads/${currentUser?.uid || "guest"}/${Date.now()}-${attachment.fileName}`;
    const uploadTask = uploadBytesResumable(storageReference(storageRef.current, storageKey), attachment.file);

    updateAttachmentState(attachment.id, { task: uploadTask });

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        updateAttachmentState(attachment.id, { progress });
      },
      (error) => {
        console.warn("Attachment upload failed", error);
        if (error.code !== 'storage/canceled') {
          updateAttachmentState(attachment.id, { state: 'failed', error: error.message });
        }
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          updateAttachmentState(attachment.id, { remoteUrl: url, state: 'uploaded', progress: 100 });
        } catch (uploadError) {
          console.warn("Unable to resolve storage download URL", uploadError);
          updateAttachmentState(attachment.id, { state: 'failed', error: uploadError.message });
        }
      }
    );
  }, [currentUser?.uid]);

  const uploadVoiceMessage = useCallback((voiceMessage) => {
    if (!storageRef.current || voiceMessage.state === 'uploading') return;

    setVoiceUpload(current => ({ ...current, state: 'uploading', error: null }));

    const storageKey = `social-uploads/${currentUser?.uid || "guest"}/${Date.now()}-${voiceMessage.fileName}`;
    const uploadTask = uploadBytesResumable(storageReference(storageRef.current, storageKey), voiceMessage.blob);

    setVoiceUpload(current => ({ ...current, task: uploadTask }));

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setVoiceUpload(current => ({ ...current, progress }));
      },
      (error) => {
        console.warn("Voice message upload failed", error);
        if (error.code !== 'storage/canceled') {
          setVoiceUpload(current => ({ ...current, state: 'failed', error: error.message }));
        }
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          setVoiceUpload(current => ({ ...current, remoteUrl: url, state: 'uploaded', progress: 100 }));
        } catch (uploadError) {
          console.warn("Unable to resolve storage download URL", uploadError);
          setVoiceUpload(current => ({ ...current, state: 'failed', error: uploadError.message }));
        }
      }
    );
  }, [currentUser?.uid]);

  useEffect(() => {
    const pendingAttachments = draftAttachments.filter(att => att.state === 'pending');
    if (pendingAttachments.length > 0 && storageOnline) {
      pendingAttachments.forEach((attachment) => {
        if (attachment.state !== "uploading") {
          uploadAttachment(attachment);
        }
      });
    }
  }, [draftAttachments, storageOnline, uploadAttachment]);

  useEffect(() => {
    if (voiceUpload && voiceUpload.state === 'pending' && storageOnline) {
      uploadVoiceMessage(voiceUpload);
    }
  }, [voiceUpload, storageOnline, uploadVoiceMessage]);

  const handleCancelVoiceUpload = () => {
    if (voiceUpload && voiceUpload.task) {
      voiceUpload.task.cancel();
    }
    setVoiceUpload(null);
  };

  const handleRetryVoiceUpload = () => {
    if (voiceUpload) {
      const newVoiceUpload = {
        ...voiceUpload,
        state: "pending",
        progress: 0,
        error: null,
        task: null,
      };
      setVoiceUpload(newVoiceUpload);
    }
  };

  const handleCancelUpload = (attachmentId) => {
    const attachment = draftAttachments.find(att => att.id === attachmentId);
    if (attachment && attachment.task) {
      attachment.task.cancel();
      updateAttachmentState(attachmentId, { state: 'cancelled' });
    } else {
       setDraftAttachments(current => current.filter(att => att.id !== attachmentId));
    }
  };

  const handleRetryUpload = (attachmentId) => {
    const attachment = draftAttachments.find(att => att.id === attachmentId);
    if (attachment) {
      const newAttachment = {
          ...attachment,
          state: "pending",
          progress: 0,
          error: null,
          task: null,
      };
      setDraftAttachments(current => current.map(att => att.id === attachmentId ? newAttachment : att));
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files || []);
    if (!files.length) return;

    const event = { target: { files: e.dataTransfer.files } };
    handleAttachmentFiles(event);
  };

  const handlePaste = (e) => {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    let files = [];
    for (let index in items) {
        const item = items[index];
        if (item.kind === 'file') {
            const blob = item.getAsFile();
            files.push(blob);
        }
    }
    if (files.length > 0) {
        const event = { target: { files: files } };
        handleAttachmentFiles(event);
    }
  };

  const applySkinTone = (emoji, tone) => {
    if (!tone || tone === "default") return emoji;
    const toneMap = {
      light: { "👍": "👍🏻", "👋": "👋🏻", "✋": "✋🏻", "👌": "👌🏻", "👎": "👎🏻", "✌️": "✌🏻", "🙏": "🙏🏻" },
      medium: { "👍": "👍🏽", "👋": "👋🏽", "✋": "✋🏽", "👌": "👌🏽", "👎": "👎🏽", "✌️": "✌🏽", "🙏": "🙏🏽" },
      dark: { "👍": "👍🏿", "👋": "👋🏿", "✋": "✋🏿", "👌": "👌🏿", "👎": "👎🏿", "✌️": "✌🏿", "🙏": "🙏🏿" },
    };
    return toneMap[tone]?.[emoji] || emoji;
  };

  const handleEmojiInsert = (emoji) => {
    const renderedEmoji = applySkinTone(emoji, emojiSkinTone);
    setMessageDraft((current) => `${current}${renderedEmoji}`);
    setRecentEmojis((current) => [renderedEmoji, ...current.filter((item) => item !== renderedEmoji)].slice(0, 12));
    setEmojiUsageCounts((current) => ({ ...current, [renderedEmoji]: (current[renderedEmoji] || 0) + 1 }));
    setShowEmojiPicker(false);
  };

  const sendMediaMessage = (media, type) => {
    const existing = activeChat.messages || [];
    const newMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      author: "You",
      text: "",
      type,
      fileName: media.title || media.fileName || "media",
      fileUrl: media.src,
      createdAt: Date.now(),
      status: "sent",
      reactions: {},
      isAnimated: type === "gif",
      isNew: true,
    };

    const nextConversation = {
      ...activeChat,
      messages: [...existing, newMessage],
      lastMessage: type === "gif" ? `Sent a GIF: ${media.title}` : type === "sticker" ? `Sent a sticker: ${media.title}` : "Shared media",
      unread: 0,
      updatedAt: Date.now(),
    };

    updateConversation(nextConversation);
    getSocialSocket().emit("social:message", { chatId: activeChat.id, message: newMessage });
    setShowEmojiPicker(false);
    setMessageDraft("");
    if (type === "gif") {
      setRecentGifs((current) => [media, ...current.filter((item) => item.id !== media.id)].slice(0, 6));
    }
    if (type === "sticker") {
      setRecentStickers((current) => [media, ...current.filter((item) => item.id !== media.id)].slice(0, 6));
    }
  };

  const handleReactToMessage = (messageId, emoji) => {
    const targetMessage = activeChat.messages.find((message) => message.id === messageId);
    if (!targetMessage) return;

    const nextReactions = { ...(targetMessage.reactions || {}) };
    if (nextReactions[emoji]) {
      if (nextReactions[emoji] <= 1) {
        delete nextReactions[emoji];
      } else {
        nextReactions[emoji] = nextReactions[emoji] - 1;
      }
    } else {
      nextReactions[emoji] = 1;
    }

    const nextMessages = (activeChat.messages || []).map((message) =>
      message.id === messageId ? { ...message, reactions: nextReactions } : message
    );
    const updatedConversation = { ...activeChat, messages: nextMessages, updatedAt: Date.now() };
    updateConversation(updatedConversation);
    setRecentReactions((current) => [emoji, ...current.filter((item) => item !== emoji)].slice(0, 6));
    setReactionPopupMessageId(messageId);
  };

  const handleCreateGroup = () => {
    if (!groupName.trim()) return;
    const members = [createBaseUser(profile, currentUser), ...defaultUsers.filter((user) => groupMembers.includes(user.id))];
    const newGroup = {
      id: `group-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: groupName.trim(),
      type: "group",
      avatar: groupPhoto || null,
      online: true,
      pinned: false,
      archived: false,
      unread: 0,
      lastMessage: "Group created — start the conversation.",
      lastSeen: "Active group",
      typing: false,
      members,
      messages: [
        {
          id: `msg-${Date.now()}-welcome`,
          author: "System",
          text: `Group ${groupName.trim()} created with ${members.length} members.`,
          type: "text",
          createdAt: Date.now() - 1000 * 15,
          status: "seen",
          reactions: {},
        },
      ],
      updatedAt: Date.now(),
    };
    setConversations((current) => [newGroup, ...current]);
    setActiveChatId(newGroup.id);
    setShowGroupModal(false);
    setGroupName("");
    setGroupMembers([defaultUsers[0].id]);
    setGroupPhoto("");
  };

  const handleMessageAction = (messageId, action) => {
    const currentMessages = activeChat.messages || [];
    let nextMessages = [...currentMessages];
    const message = currentMessages.find((msg) => msg.id === messageId);
    if (!message) return;

    if (action === "delete") {
      if (message.author !== "You") {
        alert("Only the sender can delete this message.");
        return;
      }
      if (window.confirm("Are you sure you want to delete this message for everyone?")) {
        nextMessages = currentMessages.map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                text: "This message was deleted",
                type: "text",
                deleted: true,
                fileUrl: null,
                fileName: null,
                fileSize: null,
                attachments: [],
              }
            : msg
        );
        const updated = { ...activeChat, messages: nextMessages, lastMessage: "This message was deleted", updatedAt: Date.now() };
        updateConversation(updated);
        getSocialSocket().emit("social:message_delete", { chatId: activeChat.id, messageId });
      }
      setMenuMessageId(null);
      return;
    } else if (action === "edit") {
      if (message.author !== "You") {
        alert("Only the sender can edit this message.");
        return;
      }
      setEditMessageId(messageId);
      setMessageDraft(message?.text || "");
      setMenuMessageId(null);
      return;
    } else if (action === "reply") {
      setReplyTarget(message);
      setMenuMessageId(null);
      return;
    } else if (action === "copy") {
      const timeStr = formatTime(message.createdAt);
      navigator.clipboard.writeText(`${message.text || ""}\n${timeStr}`);
      setMenuMessageId(null);
      return;
    } else if (action === "translate") {
      if (message.translatedText) {
        nextMessages = currentMessages.map((msg) =>
          msg.id === messageId ? { ...msg, showTranslation: !msg.showTranslation } : msg
        );
      } else {
        // Keep API Integration ready - simulated translation
        const simulatedTranslation = `[Translated] ${message.text}`;
        nextMessages = currentMessages.map((msg) =>
          msg.id === messageId ? { ...msg, translatedText: simulatedTranslation, showTranslation: true } : msg
        );
      }
    } else if (action === "pin") {
      nextMessages = currentMessages.map((msg) =>
        msg.id === messageId ? { ...msg, pinned: !msg.pinned } : msg
      );
    }
    const updated = { ...activeChat, messages: nextMessages, updatedAt: Date.now() };
    updateConversation(updated);
    setMenuMessageId(null);
  };

  const handleTogglePinChat = () => {
    handleConversationAction(activeChat.id, { pinned: !activeChat.pinned });
  };

  const handleToggleArchiveChat = () => {
    handleConversationAction(activeChat.id, { archived: !activeChat.archived });
  };

  const handleRenameConversation = () => {
    if (!renameValue.trim()) return;
    handleConversationAction(activeChat.id, { name: renameValue.trim() });
    setRenameMode(false);
  };

const startVoiceCall = async () => {
  try {
    const roomId = activeChat.id;

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: false,
    });

    localStream.current = stream;

    peerConnection.current = new RTCPeerConnection({
      iceServers: [
        {
          urls: "stun:stun.l.google.com:19302",
        },
      ],
    });

    stream.getTracks().forEach(track => {
      peerConnection.current.addTrack(track, stream);
    });

    socket.emit("join-call", roomId);

    peerConnection.current.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          roomId,
          candidate: event.candidate,
        });
      }
    };

    const offer = await peerConnection.current.createOffer();

    await peerConnection.current.setLocalDescription(offer);

    socket.emit("offer", {
      roomId,
      offer,
    });

    alert("Calling...");
  } catch (err) {
    console.error(err);
  }
};
useEffect(() => {

    socket.on("offer", async ({ roomId, offer }) => {

        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
            video: false
        });

        localStream.current = stream;

        peerConnection.current = new RTCPeerConnection({
            iceServers: [
                {
                    urls: "stun:stun.l.google.com:19302"
                }
            ]
        });

        stream.getTracks().forEach(track => {
            peerConnection.current.addTrack(track, stream);
        });

        await peerConnection.current.setRemoteDescription(
            new RTCSessionDescription(offer)
        );

        const answer = await peerConnection.current.createAnswer();

        await peerConnection.current.setLocalDescription(answer);

        socket.emit("answer", {
            roomId,
            answer
        });

    });

    socket.on("answer", async ({ answer }) => {
        await peerConnection.current.setRemoteDescription(
            new RTCSessionDescription(answer)
        );
    });

    socket.on("ice-candidate", async ({ candidate }) => {
        if (candidate) {
            await peerConnection.current.addIceCandidate(
                new RTCIceCandidate(candidate)
            );
        }
    });

    return () => {
        socket.off("offer");
        socket.off("answer");
        socket.off("ice-candidate");
    };

}, [socket]);



  const handleStartRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const source = context.createMediaStreamSource(stream);
      setAudioContext(context);
      setAudioSourceNode(source);

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event) => chunksRef.current.push(event.data);
      
      recorder.start();
      setRecordingState("recording");
      setRecordingSeconds(0);
      intervalRef.current = window.setInterval(() => {
        setRecordingSeconds((seconds) => {
          if (seconds + 1 >= MAX_RECORDING_SECONDS) {
            handleStopRecording();
            return seconds;
          }
          return seconds + 1;
        });
      }, 1000);
    } catch (error) {
      console.warn("Unable to start voice recording", error);
    }
  };

  const handlePauseRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state === "recording") {
      recorder.pause();
      setRecordingState("paused");
      window.clearInterval(intervalRef.current);
    }
  };

  const handleResumeRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state === "paused") {
      recorder.resume();
      setRecordingState("recording");
      intervalRef.current = window.setInterval(() => {
        setRecordingSeconds((seconds) => seconds + 1);
      }, 1000);
    }
  };

  const handleStopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (!recorder) return;
    
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const newVoiceUpload = {
        id: `voice-${Date.now()}`,
        blob,
        fileName: "voice-message.webm",
        fileSize: blob.size,
        previewUrl: URL.createObjectURL(blob),
        state: "pending",
        progress: 0,
        error: null,
        task: null,
      };
      setVoiceUpload(newVoiceUpload);
      recorder.stream.getTracks().forEach((track) => track.stop());
      if (audioContext) {
        audioContext.close();
        setAudioContext(null);
        setAudioSourceNode(null);
      }
    };

    recorder.stop();
    setRecordingState("finalizing");
    window.clearInterval(intervalRef.current);
  };

  const handleCancelRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state !== "inactive") recorder.stop();
    setVoiceUpload(null);
    setRecordingState("idle");
    setRecordingSeconds(0);
    window.clearInterval(intervalRef.current);
    if (audioContext) {
      audioContext.close();
      setAudioContext(null);
      setAudioSourceNode(null);
    }
  };

  const handleViewMedia = (media) => {
    const mediaItems = activeChat.messages.filter(m => m.type === 'image' || m.type === 'video' || m.type === 'pdf');
    const mediaIndex = mediaItems.findIndex(m => m.id === media.id);
    setViewingMedia({
      items: mediaItems,
      index: mediaIndex,
    });
  };

  const handleLoadMore = () => {
    setVisibleMessages((count) => Math.min((activeChat.messages || []).length, count + 20));
    setMessageLoading(true);
    window.setTimeout(() => setMessageLoading(false), 250);
  };

  const currentUserInfo = createBaseUser(profile, currentUser);
  const activeMembers = activeChat.members || [currentUserInfo];

  return (
    <section className="chat-hub" aria-label="Premium social chat">
      <div className="chat-hub-shell">
        <div className="chat-hub-header-bar">
          <div>
            <span className="eyebrow">Social Messenger</span>
            <h2>Enterprise chat experience</h2>
            <p>Dark theme, realtime conversations, files, voice notes and group chat inside your Social module.</p>
          </div>
          <div className="chat-hub-header-actions">
            <button type="button" className="ghost-btn" onClick={() => setShowGroupModal(true)}>
              <Plus size={16} /> New group
            </button>
            <button type="button" className="ghost-btn" onClick={() => handleToggleArchiveChat()}>
              <Bookmark size={16} /> {activeChat.archived ? "Restore" : "Archive"}
            </button>
          </div>
        </div>

        <div className="chat-hub-metrics">
          <div className="metric-card">
            <div>
              <span>Unread</span>
              <strong>{totalUnread}</strong>
            </div>
            <Bell size={24} />
          </div>
          <div className="metric-card">
            <div>
              <span>Online</span>
              <strong>{onlineUsers.length}</strong>
            </div>
            <Users size={24} />
          </div>
          <div className="metric-card">
            <div>
              <span>Groups</span>
              <strong>{conversations.filter((item) => item.type === "group").length}</strong>
            </div>
            <Star size={24} />
          </div>
        </div>

        <div className={`chat-hub-grid ${!showDetailsPanel ? "no-details" : ""}`}>
          <aside className="chat-hub-sidebar">
            <div className="sidebar-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search chats"
                value={chatSearch}
                onChange={(event) => setChatSearch(event.target.value)}
                aria-label="Search chats"
              />
            </div>

            <div className="sidebar-section">
              <div className="sidebar-title-row">
                <h3>Chats</h3>
                <span>{filteredChats.length} active</span>
              </div>
              <div className="sidebar-list">
                {filteredChats.map((conversation) => (
                  <button
                    type="button"
                    key={conversation.id}
                    className={`sidebar-item ${activeChatId === conversation.id ? "active" : ""}`}
                    onClick={() => handleSelectConversation(conversation.id)}
                  >
                    <div className="sidebar-avatar" style={{ backgroundImage: conversation.avatar ? `url(${conversation.avatar})` : undefined }}>
                      {!conversation.avatar ? conversation.name.charAt(0) : null}
                    </div>
                    <div className="sidebar-copy">
                      <strong>{conversation.name}</strong>
                      <p>{conversation.lastMessage}</p>
                    </div>
                    <div className="sidebar-meta">
                      {conversation.pinned ? <span className="badge pin">Pinned</span> : null}
                      {conversation.unread ? <span className="badge unread">{conversation.unread}</span> : null}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section compact">
              <div className="sidebar-title-row">
                <h3>Active users</h3>
                <span>{onlineUsers.length}</span>
              </div>
              <div className="online-list">
                {onlineUsers.map((user) => (
                  <div className="online-user" key={user.id}>
                    <div className="online-avatar" style={{ backgroundImage: `url(${user.photoUrl})` }} />
                    <div>
                      <strong>{user.name}</strong>
                      <p>{user.title}</p>
                    </div>
                    <span className="status-dot" />
                  </div>
                ))}
              </div>
            </div>

          </aside>

          <main className="chat-hub-main-panel">
            <div className="chat-panel-header">
              <div className="conversation-card">
                <div className="conversation-avatar" style={{ backgroundImage: activeChat.avatar ? `url(${activeChat.avatar})` : undefined }}>
                  {!activeChat.avatar ? activeChat.name.charAt(0) : null}
                </div>
                <div>
                  <div className="conversation-title-row">
                    <div>
                      <h3>{activeChat.name}</h3>
                      <p>{activeChat.type === "group" ? `${activeMembers.length} members` : activeChat.online ? "Online" : `Last active ${activeChat.lastSeen}`}</p>
                    </div>
                    <span className={`status-pill ${activeChat.online ? "online" : "offline"}`}>
                      {activeChat.online ? "Online" : "Offline"}
                    </span>
                  </div>
                  <div className="conversation-actions">
                    <button type="button" className="ghost-btn small" onClick={() => handleTogglePinChat()}>
                      <Star size={14} /> {activeChat.pinned ? "Unpin" : "Pin"}
                    </button>
                    <button type="button" className="ghost-btn small" onClick={() => setRenameMode((current) => !current)}>
                      <MoreHorizontal size={14} /> More
                    </button>
                  </div>
                </div>
              </div>

              <div className="message-search-row">
                <div className="search-field">
                  <Search size={18} />
                  <input
                    type="search"
                    placeholder="Search messages"
                    value={messageSearch}
                    onChange={(event) => setMessageSearch(event.target.value)}
                  />
                </div>
                <div className="header-buttons">
                  <button type="button" className="ghost-btn small">
                    <Video size={14} /> Video
                  </button>
                  <button
    className="ghost-btn small"
    onClick={startVoiceCall}
>
    <Mic size={16}/>
    Voice Call
</button>
                </div>
              </div>

              {renameMode ? (
                <div className="rename-panel">
                  <input
                    type="text"
                    value={renameValue}
                    placeholder="Rename conversation"
                    onChange={(event) => setRenameValue(event.target.value)}
                  />
                  <button type="button" className="hero-cta small" onClick={handleRenameConversation}>
                    Save
                  </button>
                </div>
              ) : null}
            </div>

            <div 
              className={`chat-window-shell ${isDragging ? 'is-dragging' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onPaste={handlePaste}
              tabIndex="0"
            >
              {activeChat.messages.length > visibleMessageSlice.length ? (
                <button type="button" className="load-more-btn" onClick={handleLoadMore}>
                  Load earlier messages
                </button>
              ) : null}
              <div className="chat-window" ref={chatScrollRef} onScroll={(event) => {
                if (event.currentTarget.scrollTop < 100 && visibleMessageSlice.length < messageResults.length) {
                  handleLoadMore();
                }
              }}>
                {groupedMessages.map((item) =>
                  item.type === "divider" ? (
                    <div className="date-divider" key={item.id}>
                      <span>{item.label}</span>
                    </div>
                  ) : (
                    <article
                      key={item.id}
                      className={`chat-message ${item.author === "You" ? "outgoing" : "incoming"} ${item.isNew ? "new-message" : ""}`}
                      onDoubleClick={!item.deleted ? () => handleReactToMessage(item.id, "❤️") : undefined}
                    >
                      <div className="message-header">
                        <strong>{item.author}</strong>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          {item.edited ? <span className="edited-badge" style={{ fontSize: "0.75rem", opacity: 0.6, background: "rgba(255,255,255,0.1)", padding: "2px 6px", borderRadius: "4px" }}>edited</span> : null}
                          <div className="message-time">{formatTime(item.createdAt)}</div>
                        </div>
                      </div>
                      
                      {item.deleted ? (
                        <p style={{ fontStyle: "italic", opacity: 0.6, margin: "6px 0" }}>This message was deleted</p>
                      ) : (
                        <>
                          {item.replyTo ? (
                            <div className="reply-card">
                              <span>{item.replyTo.author}</span>
                              <p>{item.replyTo.text}</p>
                            </div>
                          ) : null}
                          {item.type === "text" ? (
                            <p>{item.text}</p>
                          ) : item.type === "image" || item.type === "gif" || item.type === "sticker" ? (
                            <div className={`message-media-card ${item.type === "gif" ? "gif-card" : item.type === "sticker" ? "sticker-card" : ""}`} onClick={() => handleViewMedia(item)}>
                              <img className="message-media" src={item.fileUrl} alt={item.fileName} style={{cursor: 'pointer'}} />
                              {item.type === "gif" ? <span className="media-badge">GIF</span> : null}
                              {item.type === "sticker" ? <span className="media-badge">Sticker</span> : null}
                            </div>
                          ) : item.type === "video" ? (
                            <video className="message-media" controls src={item.fileUrl} onClick={() => handleViewMedia(item)} style={{cursor: 'pointer'}} />
                          ) : item.type === "voice" ? (
                            <div className="voice-message-card">
                              <div className="voice-wave" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                                <span />
                              </div>
                              <audio controls src={item.fileUrl} />
                            </div>
                          ) : (
                            <div className="file-message-card">
                              <FileText size={18} />
                              <div>
                                <strong>{item.fileName}</strong>
                                <span>{fileSizeLabel(item.fileSize || 0)}</span>
                              </div>
                              {item.fileUrl ? (
                                <a href={item.fileUrl} target="_blank" rel="noreferrer" className="download-link">
                                  Download
                                </a>
                              ) : null}
                            </div>
                          )}
                          {item.showTranslation && item.translatedText ? (
                            <div className="message-translation" style={{ fontSize: "0.9rem", fontStyle: "italic", opacity: 0.8, marginTop: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                              <span>🌐</span>
                              <span>{item.translatedText}</span>
                            </div>
                          ) : null}
                        </>
                      )}
                      
                      {!item.deleted && (
                        <div className="message-reaction-panel">
                          <div className="reaction-strip">
                            {reactionOptions.slice(0, 4).map((emoji) => (
                              <button type="button" className="reaction-chip" key={`${item.id}-${emoji}`} onClick={() => handleReactToMessage(item.id, emoji)}>
                                {emoji}
                              </button>
                            ))}
                            <button type="button" className="reaction-chip reaction-more" onClick={() => setReactionPopupMessageId((current) => current === item.id ? null : item.id)}>
                              +
                            </button>
                          </div>
                          {Object.entries(item.reactions || {}).length ? (
                            <div className="reaction-summary">
                              {Object.entries(item.reactions).map(([emoji, data]) => {
                                const count = Array.isArray(data) ? data.length : (typeof data === "number" ? data : 0);
                                if (count === 0) return null;
                                return (
                                  <button type="button" className="reaction-pill" key={`${item.id}-${emoji}`} onClick={() => handleReactToMessage(item.id, emoji)}>
                                    {emoji} {count}
                                  </button>
                                );
                              })}
                              <button type="button" className="reaction-pill" onClick={() => setReactionPopupMessageId((current) => current === item.id ? null : item.id)}>
                                +
                              </button>
                            </div>
                          ) : null}
                          {reactionPopupMessageId === item.id ? (
                            <ReactionPicker
                              onSelectReaction={(emoji) => handleReactToMessage(item.id, emoji)}
                              onClose={() => setReactionPopupMessageId(null)}
                            />
                          ) : null}
                        </div>
                      )}
                      
                      {!item.deleted && (
                        <div className="message-meta-row">
                          {item.author === "You" ? <span className="status-pill">{item.status}</span> : null}
                          <div className="message-actions">
                            <button type="button" onClick={() => setMenuMessageId((current) => current === item.id ? null : item.id)} aria-label="Open message actions">
                              <MoreHorizontal size={14} />
                            </button>
                            {menuMessageId === item.id ? (
                              <MessageActions
                                message={item}
                                currentUserId={currentUser?.uid || profile?.id || "guest"}
                                onReact={(emoji) => handleReactToMessage(item.id, emoji)}
                                onReply={() => handleMessageAction(item.id, "reply")}
                                onEdit={() => handleMessageAction(item.id, "edit")}
                                onDelete={() => handleMessageAction(item.id, "delete")}
                                onCopy={() => handleMessageAction(item.id, "copy")}
                                onTranslate={() => handleMessageAction(item.id, "translate")}
                                onShowHistory={() => setViewingHistoryMessage(item)}
                                onClose={() => setMenuMessageId(null)}
                              />
                            ) : null}
                          </div>
                        </div>
                      )}
                    </article>
                  )
                )}
                {messageLoading ? <div className="loading-label">Loading messages...</div> : null}
              </div>

              <form className="chat-input-group" onSubmit={handleSendMessage}>
                <ReplyPreview replyTarget={replyTarget} onCancel={() => setReplyTarget(null)} />
                {editMessageId ? (
                  <div className="reply-preview">
                    <span>Editing message</span>
                    <p>{activeChat.messages.find((m) => m.id === editMessageId)?.text}</p>
                    <button type="button" onClick={() => { setEditMessageId(null); setMessageDraft(""); }} aria-label="Cancel edit">Cancel</button>
                  </div>
                ) : null}
                {draftAttachments.length ? (
                  <div className="attachment-strip">
                    {draftAttachments.map((attachment) => (
                      <div className="attachment-chip" key={attachment.id}>
                        <div>
                          <strong>{attachment.fileName}</strong>
                          <span>
                            {fileSizeLabel(attachment.fileSize)}
                            {attachment.state === 'uploading' && ` - ${attachment.progress}%`}
                            {attachment.state === 'failed' && ` - Failed`}
                            {attachment.state === 'cancelled' && ` - Cancelled`}
                          </span>
                          {attachment.state === 'uploading' && (
                            <div className="progress-bar"><div style={{ width: `${attachment.progress}%` }}></div></div>
                          )}
                          {attachment.state === 'failed' && <span className="error-text">{attachment.error}</span>}
                        </div>
                        {attachment.state === 'uploading' && (
                          <button type="button" onClick={() => handleCancelUpload(attachment.id)} aria-label="Cancel upload">
                            ×
                          </button>
                        )}
                        {attachment.state === 'failed' && (
                          <button type="button" onClick={() => handleRetryUpload(attachment.id)} aria-label="Retry upload">
                            Retry
                          </button>
                        )}
                        {(attachment.state !== 'uploading' && attachment.state !== 'failed') && (
                           <button type="button" onClick={() => handleCancelUpload(attachment.id)} aria-label="Remove attachment">
                           ×
                         </button>
                        )}
                      </div>
                    ))}
                  </div>
                ) : null}
                {voiceUpload ? (
                  <div className="attachment-strip">
                    <div className="attachment-chip">
                      <div>
                        <strong>{voiceUpload.fileName}</strong>
                        <span>
                          {fileSizeLabel(voiceUpload.fileSize)}
                          {voiceUpload.state === 'uploading' && ` - ${voiceUpload.progress}%`}
                          {voiceUpload.state === 'failed' && ` - Failed`}
                          {voiceUpload.state === 'cancelled' && ` - Cancelled`}
                        </span>
                        {voiceUpload.state === 'uploading' && (
                          <div className="progress-bar"><div style={{ width: `${voiceUpload.progress}%` }}></div></div>
                        )}
                        {voiceUpload.state === 'failed' && <span className="error-text">{voiceUpload.error}</span>}
                      </div>
                      {voiceUpload.state === 'uploading' && (
                        <button type="button" onClick={handleCancelVoiceUpload} aria-label="Cancel upload">
                          ×
                        </button>
                      )}
                      {voiceUpload.state === 'failed' && (
                        <button type="button" onClick={handleRetryVoiceUpload} aria-label="Retry upload">
                          Retry
                        </button>
                      )}
                      {(voiceUpload.state !== 'uploading' && voiceUpload.state !== 'failed') && (
                         <button type="button" onClick={handleCancelVoiceUpload} aria-label="Remove attachment">
                         ×
                       </button>
                      )}
                    </div>
                  </div>
                ) : null}
                <div className="input-toolbar">
                  <button type="button" className="icon-btn" onClick={() => setShowEmojiPicker((current) => !current)} aria-label="Open emoji picker">
                    <Smile size={18} />
                  </button>
                  <textarea
                    value={messageDraft}
                    onChange={(event) => setMessageDraft(event.target.value)}
                    placeholder={editMessageId ? "Edit message..." : "Say hello..."}
                    rows={2}
                    aria-label="Message draft"
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        handleSendMessage(event);
                      }
                    }}
                  />
                  <div className="toolbar-right">
                    <label className="icon-btn upload-btn" aria-label="Upload image">
                      <ImagePlus size={18} />
                      <input type="file" accept="image/png,image/jpeg,image/jpg,image/gif" multiple onChange={handleAttachmentFiles} />
                    </label>
                    <label className="icon-btn upload-btn" aria-label="Upload file">
                      <Paperclip size={18} />
                      <input type="file" accept="application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/zip,text/plain,video/mp4" multiple onChange={handleAttachmentFiles} />
                    </label>
                    <button type="button" className="icon-btn" onClick={recordingState === "recording" ? handlePauseRecording : handleStartRecording} aria-label="Record voice message">
                      <Mic size={18} />
                    </button>
                    <button type="submit" className="send-btn">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
                <div className="recording-controls">
                  {recordingState !== "idle" && recordingState !== "finalizing" ? (
                    <div className="recording-status">
                      <span className="recording-badge" />
                      <span>{recordingState === "paused" ? "Paused" : "Recording"} • {recordingSeconds}s</span>
                      {audioContext && audioSourceNode && (
                        <VoiceVisualizer
                          audioContext={audioContext}
                          sourceNode={audioSourceNode}
                          isRecording={recordingState === 'recording'}
                        />
                      )}
                      <button type="button" onClick={recordingState === "paused" ? handleResumeRecording : handleStopRecording}>
                        {recordingState === "paused" ? "Resume" : "Stop"}
                      </button>
                      <button type="button" onClick={handleCancelRecording}>Cancel</button>
                    </div>
                  ) : null}
                </div>
                {showEmojiPicker ? (
                  <div className="emoji-picker" role="dialog" aria-label="Media picker">
                    <div className="picker-tabs" role="tablist" aria-label="Media picker tabs">
                      {[
                        { id: "emoji", label: "Emoji" },
                        { id: "gif", label: "GIF" },
                        { id: "sticker", label: "Sticker" },
                      ].map((tab) => (
                        <button type="button" key={tab.id} className={`picker-tab ${activeMediaTab === tab.id ? "active" : ""}`} onClick={() => setActiveMediaTab(tab.id)}>
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <div className="picker-toolbar">
                      {activeMediaTab === "emoji" ? (
                        <>
                          <div className="skin-tone-row" aria-label="Skin tone selector">
                            {[
                              { id: "default", label: "Default" },
                              { id: "light", label: "Light" },
                              { id: "medium", label: "Medium" },
                              { id: "dark", label: "Dark" },
                            ].map((tone) => (
                              <button type="button" key={tone.id} className={`tone-chip ${emojiSkinTone === tone.id ? "active" : ""}`} onClick={() => setEmojiSkinTone(tone.id)}>
                                {tone.label}
                              </button>
                            ))}
                          </div>
                          <input type="search" value={emojiSearch} onChange={(event) => setEmojiSearch(event.target.value)} placeholder="Search emoji" className="picker-search" aria-label="Search emoji" />
                        </>
                      ) : null}
                      {activeMediaTab === "gif" ? (
                        <input type="search" value={gifSearch} onChange={(event) => setGifSearch(event.target.value)} placeholder="Search GIFs" className="picker-search" aria-label="Search GIFs" />
                      ) : null}
                      {activeMediaTab === "sticker" ? (
                        <input type="search" value={stickerSearch} onChange={(event) => setStickerSearch(event.target.value)} placeholder="Search stickers" className="picker-search" aria-label="Search stickers" />
                      ) : null}
                    </div>
                    {activeMediaTab === "emoji" ? (
                      <div className="emoji-picker-body">
                        {emojiPickerSections.map((category, categoryIndex) => (
                          <div className="emoji-category" key={category.title}>
                            <h4>{category.title}</h4>
                            <div className="emoji-grid">
                              {category.icons.map((emoji, emojiIndex) => {
                                const globalIndex = emojiPickerSections.slice(0, categoryIndex).reduce((sum, item) => sum + item.icons.length, 0) + emojiIndex;
                                return (
                                  <button
                                    type="button"
                                    key={`${category.title}-${emoji}`}
                                    ref={(node) => {
                                      pickerButtonRefs.current[globalIndex] = node;
                                    }}
                                    className="picker-button"
                                    onClick={() => handleEmojiInsert(emoji)}
                                    onKeyDown={(event) => handlePickerKeyDown(event, globalIndex, emojiPickerSections.reduce((sum, item) => sum + item.icons.length, 0))}
                                    aria-label={`Insert ${emoji}`}
                                  >
                                    {emoji}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {activeMediaTab === "gif" ? (
                      <div className="media-grid">
                        {filteredGifs.length ? filteredGifs.map((gif, index) => (
                          <button
                            type="button"
                            key={gif.id}
                            ref={(node) => {
                              pickerButtonRefs.current[index] = node;
                            }}
                            className="media-card"
                            onClick={() => sendMediaMessage(gif, "gif")}
                            onKeyDown={(event) => handlePickerKeyDown(event, index, filteredGifs.length)}
                            aria-label={`Send GIF ${gif.title}`}
                          >
                            <img src={gif.src} alt={gif.title} />
                            <span>{gif.title}</span>
                          </button>
                        )) : <p className="picker-empty">No GIFs matched your search.</p>}
                      </div>
                    ) : null}
                    {activeMediaTab === "sticker" ? (
                      <div className="emoji-picker-body">
                        {filteredStickers.map((category, categoryIndex) => (
                          <div className="emoji-category" key={category.title}>
                            <h4>{category.title}</h4>
                            <div className="media-grid">
                              {category.stickers.map((sticker, stickerIndex) => {
                                const globalIndex = filteredStickers.slice(0, categoryIndex).reduce((sum, item) => sum + item.stickers.length, 0) + stickerIndex;
                                return (
                                  <button
                                    type="button"
                                    key={sticker.id}
                                    ref={(node) => {
                                      pickerButtonRefs.current[globalIndex] = node;
                                    }}
                                    className="media-card sticker-card-picker"
                                    onClick={() => {
                                      sendMediaMessage(sticker, "sticker");
                                      if(category.title !== "Favorites" && category.title !== "Recent") {
                                        setFavoriteStickers((current) => current.includes(sticker.id) ? current : [sticker.id, ...current].slice(0, 6));
                                      }
                                    }}
                                    onKeyDown={(event) => handlePickerKeyDown(event, globalIndex, filteredStickers.reduce((sum, item) => sum + item.stickers.length, 0))}
                                    aria-label={`Send sticker ${sticker.title}`}
                                  >
                                    <img src={sticker.src} alt={sticker.title} />
                                    <span>{sticker.title}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                        {filteredStickers.length === 0 && <p className="picker-empty">No stickers matched your search.</p>}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </form>
            </div>
          </main>

          {showDetailsPanel && (
            <aside className="chat-hub-right-panel">
              <div className="panel-card info-panel">
                <div className="panel-header">
                  <h3>Conversation details</h3>
                </div>
                <div className="info-group">
                  <div className="info-row">
                    <span>Participants</span>
                    <strong>{activeMembers.length}</strong>
                  </div>
                  <div className="info-row">
                    <span>Last active</span>
                    <strong>{activeChat.lastSeen}</strong>
                  </div>
                  <div className="info-row">
                    <span>Files shared</span>
                    <strong>{(activeChat.messages || []).filter((message) => message.type !== "text").length}</strong>
                  </div>
                </div>
              </div>

              <div className="panel-card asset-panel">
                <div className="panel-header">
                  <h3>Shared files</h3>
                </div>
                <div className="shared-assets">
                  {(activeChat.messages || [])
                    .filter((message) => message.type !== "text")
                    .slice(-6)
                    .map((message) => (
                      <div className="asset-card" key={message.id}>
                        <div className="asset-icon">
                          {message.type === "image" ? <ImagePlus size={18} /> : message.type === "video" ? <Video size={18} /> : <FileText size={18} />}
                        </div>
                        <div>
                          <strong>{message.fileName || "Media file"}</strong>
                          <span>{message.type.toUpperCase()}</span>
                        </div>
                        {message.fileUrl ? (
                          <a href={message.fileUrl} target="_blank" rel="noreferrer">
                            Open
                          </a>
                        ) : null}
                      </div>
                    ))}
                </div>
              </div>

              <div className="panel-card members-panel">
                <div className="panel-header">
                  <h3>Members</h3>
                </div>
                <div className="member-list">
                  {activeMembers.map((member) => (
                    <div className="member-item" key={member.id}>
                      <div className="member-avatar" style={{ backgroundImage: member.photoUrl ? `url(${member.photoUrl})` : undefined }}>
                        {!member.photoUrl ? member.name.charAt(0) : null}
                      </div>
                      <div>
                        <strong>{member.name}</strong>
                        <span>{member.title || member.username}</span>
                      </div>
                      <span className={`status-dot ${member.online ? "online" : "offline"}`} />
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>

        {viewingHistoryMessage ? (
          <EditHistory
            history={viewingHistoryMessage.editHistory}
            onClose={() => setViewingHistoryMessage(null)}
          />
        ) : null}

        {showGroupModal ? (
          <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal-card">
              <div className="modal-header">
                <div>
                  <h3>Create group chat</h3>
                  <p>Build a new team room with members and a custom title.</p>
                </div>
                <button type="button" onClick={() => setShowGroupModal(false)} aria-label="Close dialog">
                  ×
                </button>
              </div>
              <div className="modal-body">
                <label>
                  Group name
                  <input type="text" value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="Launch team" />
                </label>
                <label>
                  Group photo URL
                  <input type="url" value={groupPhoto} onChange={(event) => setGroupPhoto(event.target.value)} placeholder="Optional image URL" />
                </label>
                <div className="group-members-panel">
                  <strong>Add members</strong>
                  <div className="member-options">
                    {defaultUsers.map((user) => (
                      <button
                        key={user.id}
                        type="button"
                        className={groupMembers.includes(user.id) ? "member-selected" : "member-option"}
                        onClick={() => {
                          setGroupMembers((current) =>
                            current.includes(user.id) ? current.filter((id) => id !== user.id) : [...current, user.id]
                          );
                        }}
                      >
                        <div className="member-avatar small" style={{ backgroundImage: `url(${user.photoUrl})` }} />
                        <span>{user.name}</span>
                        {groupMembers.includes(user.id) ? <CheckCircle2 size={16} /> : null}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="ghost-btn" onClick={() => setShowGroupModal(false)}>
                  Cancel
                </button>
                <button type="button" className="hero-cta" onClick={handleCreateGroup}>
                  Create group
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
      {viewingMedia && <MediaViewer media={viewingMedia} onClose={() => setViewingMedia(null)} />}
    </section>
  );
}

export default ChatHub;
