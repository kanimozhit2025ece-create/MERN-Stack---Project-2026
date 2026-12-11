
const app = require('./app');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const { parseCookie} = require('cookie');

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173', 'http://localhost:5174',
            'https://mern-stack-project-2026-blue.vercel.app'],
        methods: ['GET', 'POST'],
        credentials: true
    }
});

io.use((socket, next) => {
    try {
         console.log("Socket Authentication Started");

        const token = parseCookie(socket.handshake.headers.cookie || '').token;

        if (!token) {
            return next(new Error("Login First"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded;

        next();
    }
   catch (err) {
    console.log("Socket Authentication Error:", err);
    next(new Error(err.message));
}
});
io.on('connection', (socket) => {
    console.log("User Connected");
    console.log("User ID:", socket.user.id);

    if (socket.user.role === 'admin') {
        socket.join('admins');
    }

    socket.join(socket.user.id);

    socket.on('sendMessage', (data) => {
        console.log("Message Receive:", data);

        socket.broadcast.emit('receiveMessage', {
            senderId: socket.user.id,
            message: data
        });
    });

    socket.on('disconnect', () => {
        console.log("User Disconnected:", socket.user.id);
    });
});
module.exports.io = io;

const PORT = process.env.PORT || 3010;


server.listen(PORT,'0.0.0.0', () => {
    console.log(`Server running on Port http://localhost:${PORT}`);
});
