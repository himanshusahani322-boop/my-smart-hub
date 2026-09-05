require("dotenv").config();
const http = require("http");
const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const quoteRoutes = require("./routes/quoteRoutes");

const app = express();
const server = http.createServer(app);

// CORS configuration
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim())
  : "*";

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoints (for hosting monitors & load balancers)
app.get(["/health", "/api/health"], (req, res) => {
  res.status(200).json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Quote routes (handles /api/request-quote and /api/quotes)
app.use("/api", quoteRoutes);

// Newsletter subscription endpoint
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes("@")) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  console.log(`📬 Newsletter subscription received: ${email}`);
  return res.status(200).json({
    success: true,
    message: "Thank you for subscribing to the Smart Hub newsletter!",
  });
});

// Sample curated industry news by branch
const branchNewsData = {
  cse: [
    {
      title: "Generative AI and Agentic Systems in Modern Software Engineering",
      description: "How next-generation developer tooling and AI agents are transforming computer science careers.",
      url: "https://news.google.com/search?q=computer+science+engineering",
    },
    {
      title: "Cloud Computing & Kubernetes in 2026",
      description: "Trends in scalable backend architectures, serverless technologies, and microservices.",
      url: "https://news.google.com/search?q=cloud+computing+trends",
    },
  ],
  electrical: [
    {
      title: "Smart Grid Technologies & Clean Energy Integration",
      description: "Adoption of renewable energy systems and real-time smart grid monitoring.",
      url: "https://news.google.com/search?q=electrical+engineering",
    },
    {
      title: "EV Battery Management Systems and Power Electronics",
      description: "Recent breakthroughs in high-efficiency inverters and electric mobility.",
      url: "https://news.google.com/search?q=electric+vehicle+power+electronics",
    },
  ],
  electronics: [
    {
      title: "Semiconductor Manufacturing & Edge AI Chips",
      description: "The global push for localized semiconductor fabrication and ultra-low-power microcontrollers.",
      url: "https://news.google.com/search?q=electronics+engineering",
    },
    {
      title: "IoT Sensor Innovations and Embedded Firmware Trends",
      description: "Next-gen sensors for industrial IoT, telemetry, and automated robotics.",
      url: "https://news.google.com/search?q=embedded+systems+iot+news",
    },
  ],
  mechanical: [
    {
      title: "Additive Manufacturing and Industrial Robotics",
      description: "Advanced metal 3D printing and robotic process automation on assembly lines.",
      url: "https://news.google.com/search?q=mechanical+engineering",
    },
    {
      title: "Computational Fluid Dynamics in Automotive Design",
      description: "Using aerodynamic simulation models to improve electric vehicle efficiency.",
      url: "https://news.google.com/search?q=aerodynamics+mechanical+design",
    },
  ],
  civil: [
    {
      title: "Sustainable Construction Materials and Green Concrete",
      description: "Reducing carbon footprints in modern civil infrastructure through low-carbon cement.",
      url: "https://news.google.com/search?q=civil+engineering",
    },
    {
      title: "Smart Cities and IoT-enabled Structural Health Monitoring",
      description: "Real-time strain and vibration monitoring for bridges, highways, and tunnels.",
      url: "https://news.google.com/search?q=smart+infrastructure+civil",
    },
  ],
};

// Branch news endpoint
app.get("/api/news/:branch", (req, res) => {
  const branchKey = (req.params.branch || "").toLowerCase();
  const news = branchNewsData[branchKey] || [
    {
      title: `${req.params.branch.toUpperCase()} Industry Trends & Updates`,
      description: "Latest research publications, career opportunities, and industry insights.",
      url: `https://news.google.com/search?q=${encodeURIComponent(req.params.branch + " engineering")}`,
    },
  ];

  res.status(200).json(news);
});

// Socket.IO Setup (Unified realtime server for Social Hub)
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  },
});

const users = new Map();
const stories = new Map();

io.on("connection", (socket) => {
  socket.on("social:join", ({ userId, name }) => {
    if (!userId) return;
    users.set(socket.id, { userId, name });
    socket.join(`user:${userId}`);
    io.emit("social:presence", Array.from(users.values()));
    socket.emit("social:stories", Array.from(stories.values()));
  });

  socket.on("social:typing", ({ chatId, typing, name }) =>
    socket.to(`chat:${chatId}`).emit("social:typing", { chatId, typing, name })
  );

  socket.on("social:join-chat", (chatId) => socket.join(`chat:${chatId}`));

  socket.on("social:message", (message) =>
    socket.to(`chat:${message.chatId}`).emit("social:message", message)
  );

  socket.on("social:notification", (notice) => io.emit("social:notification", notice));

  socket.on("social:story", (story) => {
    const storyId = `story:${Date.now()}`;
    const newStory = { ...story, id: storyId, createdAt: new Date() };
    stories.set(storyId, newStory);
    io.emit("social:story", newStory);
  });

  socket.on("disconnect", () => {
    users.delete(socket.id);
    io.emit("social:presence", Array.from(users.values()));
  });
});

// Auto-cleanup expired stories (12 hours)
setInterval(() => {
  const now = new Date();
  for (const [storyId, story] of stories.entries()) {
    const storyAge = now - new Date(story.createdAt);
    if (storyAge > 12 * 60 * 60 * 1000) {
      stories.delete(storyId);
      io.emit("social:story:delete", storyId);
    }
  }
}, 60 * 1000);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Smart Hub Server running on port ${PORT}`);
  console.log(`📡 Realtime Socket.IO gateway active on port ${PORT}`);
  console.log(`🩺 Health check available at http://localhost:${PORT}/health`);
});

module.exports = { app, server };
