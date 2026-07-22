import { io } from "socket.io-client";

let socket;
export function getSocialSocket() {
  if (!socket) socket = io(process.env.REACT_APP_SOCIAL_SOCKET_URL || "http://localhost:4001", { autoConnect: true, reconnection: true, transports: ["websocket", "polling"] });
  return socket;
}
