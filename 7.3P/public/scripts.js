const socket = io();

socket.on('roomCount', (count) => {
    document.getElementById('count').innerText = count;
});

socket.on('disconnect', () => {
    document.getElementById('count').innerText = 'Disconnected';
});