import { useEffect, useMemo, useRef, useState } from "react";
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
  FileHeart,
  Gift,
} from "lucide-react";
import "./ChatHub.css";
import { getSocialSocket } from "./socialSocket";

const emojiCategories = [
  {
    title: "Smileys",
    icons: ["😀", "😂", "🥰", "😎", "🤩", "😍", "😉", "😁", "😇", "🙌"],
  },
  {
    title: "Activity",
    icons: ["🔥", "💬", "🎉", "🚀", "✨", "⭐", "⚡", "🎧", "🎯", "🏆"],
  },
  {
    title: "Objects",
    icons: ["📎", "📁", "📷", "🎥", "🎵", "🖼️", "📄", "📦", "📌", "🔒"],
  },
];

const slashCommands = [
  { command: "/help", description: "Show all available commands" },
  { command: "/shrug", description: "Append ¯\\_(ツ)_/¯ to your message" },
  { command: "/giphy", description: "Search for a GIF" },
  { command: "/remind", description: "Set a reminder" },
];

const hashtags = [
  { tag: "#product", description: "Product-related discussions" },
  { tag: "#engineering", description: "Engineering-related discussions" },
  { tag: "#design", description: "Design-related discussions" },
  { tag: "#marketing", description: "Marketing-related discussions" },
];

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
  const [messageDraft, setMessageDraft] = useState("");
  const [draftAttachments, setDraftAttachments] = useState([]);
  const [recordingState, setRecordingState] = useState("idle");
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupMembers, setGroupMembers] = useState([defaultUsers[0].id]);
  const [groupPhoto, setGroupPhoto] = useState("");
  const [menuMessageId, setMenuMessageId] = useState(null);
  const [renameMode, setRenameMode] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [storageOnline, setStorageOnline] = useState(false);
  const [messageLoading, setMessageLoading] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState(20);
  const [isSending, setIsSending] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionType, setSuggestionType] = useState("");
  const [suggestionQuery, setSuggestionQuery] = useState("");

  const chatScrollRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const intervalRef = useRef(null);
  const textareaRef = useRef(null);
  const MAX_MESSAGE_LENGTH = 2000;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [messageDraft]);

  const activeChat = useMemo(
    () => conversations.find((conversation) => conversation.id === activeChatId) || conversations[0],
    [activeChatId, conversations]
  );
  const storageKey = defaultStorageKey(currentUser);
  const firestoreRef = useRef(null);
  const storageRef = useRef(null);

  // FEATURE: Draft auto-save
  useEffect(() => {
    // Load initial draft for the first active chat
    if (activeChatId) {
      const draft = localStorage.getItem(`draft_${activeChatId}`);
      if (draft) {
        setMessageDraft(draft);
      }
    }
  }, []);

  // FEATURE: Restore unsent draft
  useEffect(() => {
    if (activeChatId) {
      localStorage.setItem(`draft_${activeChatId}`, messageDraft);
    }
  }, [messageDraft, activeChatId]);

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
    if (!activeChatId && conversations.length) {
      setActiveChatId(conversations[0].id);
    }
  }, [activeChatId, conversations]);

  useEffect(() => {
    if (!chatScrollRef.current) return;
    chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
  }, [activeChatId, activeChat.messages.length, messageLoading]);

  // FEATURE: Suggestions and autocomplete
  useEffect(() => {
    const draft = messageDraft.toLowerCase();
    const lastWord = draft.split(" ").pop() || "";
    if (lastWord.startsWith("@")) {
      setShowSuggestions(true);
      setSuggestionType("user");
      setSuggestionQuery(lastWord.slice(1));
    } else if (lastWord.startsWith("#")) {
      setShowSuggestions(true);
      setSuggestionType("hashtag");
      setSuggestionQuery(lastWord.slice(1));
    } else if (lastWord.startsWith("/")) {
      setShowSuggestions(true);
      setSuggestionType("command");
      setSuggestionQuery(lastWord.slice(1));
    } else {
      setShowSuggestions(false);
    }
  }, [messageDraft]);

  const filteredSuggestions = useMemo(() => {
    if (!showSuggestions) return [];
    if (suggestionType === "user") {
      return defaultUsers.filter(user => user.name.toLowerCase().includes(suggestionQuery));
    }
    if (suggestionType === "hashtag") {
      return hashtags.filter(hashtag => hashtag.tag.toLowerCase().includes(suggestionQuery));
    }
    if (suggestionType === "command") {
      return slashCommands.filter(command => command.command.toLowerCase().includes(suggestionQuery));
    }
    return [];
  }, [showSuggestions, suggestionType, suggestionQuery]);

  const handleSuggestionClick = (suggestion) => {
    const words = messageDraft.split(" ");
    words.pop();
    const newDraft = [...words, suggestion].join(" ") + " ";
    setMessageDraft(newDraft);
    setShowSuggestions(false);
  };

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
    // Save current draft before switching
    if (activeChatId) {
      localStorage.setItem(`draft_${activeChatId}`, messageDraft);
    }
    setActiveChatId(conversationId);
    // Load draft for new conversation
    const draft = localStorage.getItem(`draft_${conversationId}`);
    setMessageDraft(draft || "");

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unread: 0, typing: false } : conversation
      )
    );
    setMessageSearch("");
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (isSending || (!messageDraft.trim() && !draftAttachments.length && !recordedAudio)) return;

    setIsSending(true);

    const existing = activeChat.messages || [];
    const newMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      author: "You",
      text: messageDraft.trim() || "",
      type: recordedAudio ? "voice" : draftAttachments.length ? draftAttachments[0].type || "file" : "text",
      fileName: draftAttachments[0]?.fileName || recordedAudio?.fileName || undefined,
      fileSize: draftAttachments[0]?.fileSize || recordedAudio?.fileSize || undefined,
      fileUrl: draftAttachments[0]?.remoteUrl || recordedAudio?.previewUrl || draftAttachments[0]?.fileUrl || undefined,
      attachments: draftAttachments.length ? draftAttachments : [],
      recordedAudio: recordedAudio ? recordedAudio : null,
      createdAt: Date.now(),
      status: "sending",
      reactions: {},
      replyTo: replyTarget ? { author: replyTarget.author, text: replyTarget.text || replyTarget.fileName } : null,
    };

    const nextConversation = {
      ...activeChat,
      messages: [...existing, newMessage],
      lastMessage: messageDraft.trim() || recordedAudio?.fileName || draftAttachments[0]?.fileName || "Voice note sent",
      unread: 0,
      updatedAt: Date.now(),
    };

    updateConversation(nextConversation);
    getSocialSocket().emit("social:message", { chatId: activeChat.id, message: newMessage });
    setMessageDraft("");
    if (activeChatId) {
      localStorage.removeItem(`draft_${activeChatId}`);
    }
    setDraftAttachments([]);
    setReplyTarget(null);
    setRecordedAudio(null);
    setRecordingState("idle");
    setRecordingSeconds(0);
    setMenuMessageId(null);
    setIsSending(false);
  };

  const handlePaste = (event) => {
    const files = Array.from(event.clipboardData.files || []);
    if (files.length) {
      event.preventDefault();
      handleAttachmentFiles({ target: { files } });
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files || []);
    if (files.length) {
      handleAttachmentFiles({ target: { files } });
    }
  };


  const handleConversationAction = (conversationId, updates) => {
    const conversation = conversations.find((item) => item.id === conversationId);
    if (!conversation) return;
    updateConversation({ ...conversation, ...updates, updatedAt: Date.now() });
  };

  const handleAttachmentFiles = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const attachments = files.map((file) => {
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
        state: storageOnline ? "uploading" : "local",
      };
      if (storageOnline) {
        uploadAttachment(attachment);
      }
      return attachment;
    });
    setDraftAttachments((current) => [...current, ...attachments]);
    event.target.value = null;
  };

  const uploadAttachment = async (attachment) => {
    if (!storageRef.current) return;
    const storageKey = `social-uploads/${currentUser?.uid || "guest"}/${Date.now()}-${attachment.fileName}`;
    const uploadTask = uploadBytesResumable(storageReference(storageRef.current, storageKey), attachment.file);
    uploadTask.on(
      "state_changed",
      () => {},
      (error) => {
        console.warn("Attachment upload failed", error);
        setDraftAttachments((current) =>
          current.map((item) => (item.id === attachment.id ? { ...item, state: "failed" } : item))
        );
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          setDraftAttachments((current) =>
            current.map((item) => (item.id === attachment.id ? { ...item, remoteUrl: url, state: "uploaded" } : item))
          );
        } catch (uploadError) {
          console.warn("Unable to resolve storage download URL", uploadError);
          setDraftAttachments((current) =>
            current.map((item) => (item.id === attachment.id ? { ...item, state: "failed" } : item))
          );
        }
      }
    );
  };

  const handleEmojiInsert = (emoji) => {
    setMessageDraft((current) => `${current}${emoji}`);
    setShowEmojiPicker(false);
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
    if (action === "delete") {
      nextMessages = currentMessages.filter((message) => message.id !== messageId);
    } else if (action === "edit") {
      const message = currentMessages.find((message) => message.id === messageId);
      setMessageDraft(message?.text || "");
      setMenuMessageId(null);
      return;
    } else if (action === "reply") {
      const message = currentMessages.find((message) => message.id === messageId);
      setReplyTarget(message);
      setMenuMessageId(null);
      return;
    } else if (action === "copy") {
      navigator.clipboard.writeText(currentMessages.find((message) => message.id === messageId)?.text || "");
      setMenuMessageId(null);
      return;
    } else if (action === "pin") {
      nextMessages = currentMessages.map((message) =>
        message.id === messageId ? { ...message, pinned: !message.pinned } : message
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

  const handleStartRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      const chunks = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const previewUrl = URL.createObjectURL(blob);
        setRecordedAudio({ blob, previewUrl, fileName: "voice-message.webm", fileSize: blob.size });
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.start();
      setRecordingState("recording");
      setRecordingSeconds(0);
      intervalRef.current = window.setInterval(() => {
        setRecordingSeconds((seconds) => seconds + 1);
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
    recorder.stop();
    setRecordingState("finalizing");
    window.clearInterval(intervalRef.current);
    setTimeout(() => {
      setRecordingState("idle");
    }, 200);
  };

  const handleCancelRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state !== "inactive") recorder.stop();
    setRecordedAudio(null);
    setRecordingState("idle");
    setRecordingSeconds(0);
    window.clearInterval(intervalRef.current);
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

        <div className="chat-hub-grid">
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
                  <button type="button" className="ghost-btn small">
                    <Mic size={14} /> Voice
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

            <div className="chat-window-shell">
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
                      className={`chat-message ${item.author === "You" ? "outgoing" : "incoming"}`}
                    >
                      <div className="message-header">
                        <strong>{item.author}</strong>
                        <div className="message-time">{formatTime(item.createdAt)}</div>
                      </div>
                      {item.replyTo ? (
                        <div className="reply-card">
                          <span>{item.replyTo.author}</span>
                          <p>{item.replyTo.text}</p>
                        </div>
                      ) : null}
                      {item.type === "text" ? (
                        <p>{item.text}</p>
                      ) : item.type === "image" ? (
                        <img className="message-media" src={item.fileUrl} alt={item.fileName} />
                      ) : item.type === "video" ? (
                        <video className="message-media" controls src={item.fileUrl} />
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
                      <div className="message-meta-row">
                        {item.author === "You" ? <span className="status-pill">{item.status}</span> : null}
                        <div className="message-actions">
                          <button type="button" onClick={() => setMenuMessageId(item.id)} aria-label="Open message actions">
                            <MoreHorizontal size={14} />
                          </button>
                          {menuMessageId === item.id ? (
                            <div className="message-action-menu">
                              <button type="button" onClick={() => handleMessageAction(item.id, "reply")}>Reply</button>
                              <button type="button" onClick={() => handleMessageAction(item.id, "edit")}>Edit</button>
                              <button type="button" onClick={() => handleMessageAction(item.id, "copy")}>Copy</button>
                              <button type="button" onClick={() => handleMessageAction(item.id, "pin")}>Pin</button>
                              <button type="button" onClick={() => handleMessageAction(item.id, "delete")}>Delete</button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  )
                )}
                {messageLoading ? <div className="loading-label">Loading messages...</div> : null}
              </div>

              <form
                className={`chat-input-group ${isDragging ? "dragging" : ""}`}
                onSubmit={handleSendMessage}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {showSuggestions && filteredSuggestions.length > 0 && (
                  <div id="suggestions-popup" role="listbox" className="suggestions-popup">
                    {filteredSuggestions.map((item, index) => (
                      <button
                        key={index}
                        type="button"
                        role="option"
                        aria-selected={index === 0}
                        className="suggestion-item"
                        onClick={() => handleSuggestionClick(item.username || item.tag || item.command)}
                      >
                        {item.name || item.tag || item.command}
                        <span className="suggestion-description">{item.title || item.description}</span>
                      </button>
                    ))}
                  </div>
                )}
                {isDragging && <div className="drag-overlay">Drop files to attach</div>}
                {replyTarget ? (
                  <div className="reply-preview">
                    <span>Replying to {replyTarget.author}</span>
                    <p>{replyTarget.text || replyTarget.fileName}</p>
                    <button type="button" onClick={() => setReplyTarget(null)} aria-label="Cancel reply">Cancel</button>
                  </div>
                ) : null}
                {draftAttachments.length ? (
                  <div className="attachment-strip">
                    {draftAttachments.map((attachment) => (
                      <div className="attachment-chip" key={attachment.id}>
                        <div>
                          <strong>{attachment.fileName}</strong>
                          <span>{fileSizeLabel(attachment.fileSize)}</span>
                        </div>
                        <button type="button" onClick={() => setDraftAttachments((current) => current.filter((item) => item.id !== attachment.id))}>
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
                {recordedAudio ? (
                  <div className="voice-preview">
                    <strong>Voice note ready</strong>
                    <audio controls src={recordedAudio.previewUrl} />
                    <button type="button" onClick={() => setRecordedAudio(null)}>Remove</button>
                  </div>
                ) : null}
                <div className="input-toolbar">
                  <button type="button" className="icon-btn" onClick={() => setShowEmojiPicker((current) => !current)} aria-label="Open emoji picker">
                    <Smile size={18} />
                  </button>
                  {/* FEATURE: Auto-resizing textarea */}
                  <textarea
                    ref={textareaRef}
                    value={messageDraft}
                    onChange={(event) => setMessageDraft(event.target.value)}
                    placeholder="Say hello…"
                    rows={1}
                    maxLength={MAX_MESSAGE_LENGTH}
                    aria-label="Message input"
                    aria-controls="suggestions-popup"
                    aria-expanded={showSuggestions}
                    disabled={isSending}
                    onPaste={handlePaste}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey || !event.shiftKey)) {
                        event.preventDefault();
                        handleSendMessage(event);
                      }
                    }}
                  />
                  <div className="toolbar-right">
                    {/* FEATURE: GIF picker integration hook */}
                    <button type="button" className="icon-btn" aria-label="Open GIF picker" onClick={() => alert("GIF picker not implemented")}>
                      <Gift size={18} />
                    </button>
                    {/* FEATURE: Sticker picker integration hook */}
                    <button type="button" className="icon-btn" aria-label="Open Sticker picker" onClick={() => alert("Sticker picker not implemented")}>
                      <FileHeart size={18} />
                    </button>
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
                    {/* FEATURE: Smart send button state */}
                    <button type="submit" className="send-btn" disabled={isSending || (!messageDraft.trim() && !draftAttachments.length && !recordedAudio)}>
                      {isSending ? <div className="loader" /> : <Send size={18} />}
                    </button>
                  </div>
                </div>
                <div className="input-footer">
                    {/* FEATURE: Character counter */}
                    <div className="char-counter" aria-live="polite" aria-atomic="true">{messageDraft.length} / {MAX_MESSAGE_LENGTH}</div>
                </div>
                <div className="recording-controls">
                  {recordingState !== "idle" ? (
                    <div className="recording-status">
                      <span className="recording-badge" />
                      <span>{recordingState === "paused" ? "Paused" : "Recording"} • {recordingSeconds}s</span>
                      <button type="button" onClick={recordingState === "paused" ? handleResumeRecording : handleStopRecording}>
                        {recordingState === "paused" ? "Resume" : "Stop"}
                      </button>
                      <button type="button" onClick={handleCancelRecording}>Cancel</button>
                    </div>
                  ) : null}
                </div>
                {showEmojiPicker ? (
                  <div className="emoji-picker">
                    {emojiCategories.map((category) => (
                      <div className="emoji-category" key={category.title}>
                        <h4>{category.title}</h4>
                        <div className="emoji-grid">
                          {category.icons.map((emoji) => (
                            <button type="button" key={emoji} onClick={() => handleEmojiInsert(emoji)}>
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </form>
            </div>
          </main>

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
        </div>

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
    </section>
  );
}

export default ChatHub;
