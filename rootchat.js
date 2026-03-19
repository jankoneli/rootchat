const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server);

var users = {

}

app.get('/', (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

io.on('connection', (socket) => {
  console.log('a user connected');
  socket.on("msg", (user, msg) => {
    console.log(msg)
    io.emit("recv", user, msg)
  })
});



server.listen(5000, () => {
  console.log('server running at http://localhost:5000');
});