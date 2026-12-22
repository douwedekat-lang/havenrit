const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const players = {};

io.on('connection', (socket) => {
  players[socket.id] = {
    id: socket.id,
    x: 30,
    z: -30,
    h: 0,
    mode: 'car',
    loc: 'out',
    carType: 1,
    carColor: 0xff5d73,
    gun: false
  };

  socket.emit('initPlayers', { id: socket.id, players });
  socket.broadcast.emit('playerJoined', players[socket.id]);

  socket.on('state', (data) => {
    if (!players[socket.id]) return;
    Object.assign(players[socket.id], data);
    socket.broadcast.emit('playerUpdated', players[socket.id]);
  });

  socket.on('shoot', (data) => {
    socket.broadcast.emit('playerShot', { id: socket.id, ...data });
    if (data.hitId && players[data.hitId]) {
      io.to(data.hitId).emit('gotHit', { by: socket.id, dmg: data.dmg || 1 });
    }
  });

  socket.on('disconnect', () => {
    delete players[socket.id];
    io.emit('playerLeft', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Havenrit multiplayer draait op poort ' + PORT));

