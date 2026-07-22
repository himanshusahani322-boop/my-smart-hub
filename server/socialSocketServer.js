const http = require("http");
const { Server } = require("socket.io");

// Standalone Social Hub gateway. It deliberately lives beside the existing API
// server so no existing routes, middleware, or integrations are changed.
const server = http.createServer();
const io = new Server(server, { cors: { origin: process.env.SOCIAL_CLIENT_ORIGIN || "http://localhost:3000", methods: ["GET", "POST"] } });
const users = new Map();

io.on("connection", (socket) => {
  socket.on("social:join", ({ userId, name }) => {
    if (!userId) return;
    users.set(socket.id, { userId, name });
    socket.join(`user:${userId}`);
    io.emit("social:presence", Array.from(users.values()));
  });
  socket.on("social:typing", ({ chatId, typing, name }) => socket.to(`chat:${chatId}`).emit("social:typing", { chatId, typing, name }));
  socket.on("social:join-chat", (chatId) => socket.join(`chat:${chatId}`));
  socket.on("social:message", (message) => socket.to(`chat:${message.chatId}`).emit("social:message", message));
  socket.on("social:notification", (notice) => io.emit("social:notification", notice));
  socket.on("social:story", (story) => io.emit("social:story", story));
  socket.on("disconnect", () => { users.delete(socket.id); io.emit("social:presence", Array.from(users.values())); });
});

const port = Number(process.env.SOCIAL_SOCKET_PORT || 4001);
server.listen(port, () => console.log(`Social Socket.io gateway listening on ${port}`));
