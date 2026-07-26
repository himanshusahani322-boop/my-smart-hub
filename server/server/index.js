io.on("connection", (socket) => {
  socket.on("join-call", (roomId) => {
    socket.join(roomId);
  });

  socket.on("offer", (data) => {
    socket.to(data.roomId).emit("offer", data);
  });

  socket.on("answer", (data) => {
    socket.to(data.roomId).emit("answer", data);
  });

  socket.on("ice-candidate", (data) => {
    socket.to(data.roomId).emit("ice-candidate", data);
  });

  socket.on("end-call", (roomId) => {
    socket.to(roomId).emit("call-ended");
  });
});