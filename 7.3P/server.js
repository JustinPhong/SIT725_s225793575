const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    io.emit('roomCount', io.of('/').sockets.size);

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        io.emit('roomCount', io.of('/').sockets.size);
    });
});

server.listen(3000, () => {
    console.log('Study Room running at http://localhost:3000');
});