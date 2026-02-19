const express = require("express");
const cors = require("cors");
const http = require('http');
const { Server } = require("socket.io");
const path = require("path");
const jwt = require("jsonwebtoken");

require('dotenv').config()

const app = express();
const server = http.createServer(app);

// await sequelize.sync({ force: true });

// Socket.io authentication middleware
const socketAuthMiddleware = (socket, next) => {
  try {
    const token = socket.handshake.auth.token || socket.handshake.query.token;
    const userId = socket.handshake.auth.userId || socket.handshake.query.id;

    if (!token || !userId) {
      return next(new Error('Authentication failed: missing token or userId'));
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'meetoxx_secret_key_2025');

    if (decoded.id !== parseInt(userId)) {
      return next(new Error('Authentication failed: token mismatch'));
    }

    // Attach user info to socket
    socket.userId = parseInt(userId);
    socket.user = decoded;
    next();
  } catch (error) {
    console.error('Socket authentication error:', error.message);
    next(new Error('Authentication failed: ' + error.message));
  }
};

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Use socket authentication middleware
io.use(socketAuthMiddleware);

const PORT = process.env.PORT || 3001;

// CORS Configuration - Restrict origins in production
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

// Middleware - Order matters!
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use("/uploads", express.static("uploads"));

app.set("views", path.join(__dirname, "../views"));
app.set("view engine", "ejs");

// Import authentication middleware
const authMiddleware = require("../middlewares/authMiddleware");

// Health Check
app.get("/", (req, res) => {
  res.json({ Success: "Welcome", port: PORT });
});

app.get("/test-upload", (req, res) => {
  console.log("Rendering test-upload.ejs");
  res.render("test-upload");
});

const { insertMessage } = require("../controllers/user/messageController");
const { userStatusOnline, userStatusOffline } = require("../controllers/user/userStatusController");

const chatSocket = io.of("/chats");

chatSocket.on("connection", (socket) => {
    const userId = socket.userId;
    socket.join(userId);
    userStatusOnline(userId);
    socket.broadcast.emit("online", `${userId}`);

    console.log(`✅ User ${userId} connected to /chats`);

    socket.on('disconnect', () => {
        console.log(`User ${userId} disconnected from /chats`);
        socket.broadcast.emit("offline", `${userId}`);
        userStatusOffline(userId);
        socket.leave(userId);
    });

    socket.on('error', (error) => {
        console.error(`Socket error for user ${userId}:`, error);
    });
});

const chatRoomSocket = io.of("/chatRoom");

chatRoomSocket.on("connection", (socket) => {
    const userId = socket.userId;
    socket.join(userId);

    console.log(`✅ User ${userId} connected to /chatRoom`);

    socket.on('disconnect', () => {
        console.log(`User ${userId} disconnected from /chatRoom`);
        socket.leave(userId);
    });

    socket.on('send_message', (newData) => {
        try {
            const data = JSON.parse(newData);

            // Verify message sender is the authenticated user
            if (data.senderId !== userId) {
                socket.emit('error', 'Unauthorized: sender mismatch');
                return;
            }

            insertMessage(data);
            chatRoomSocket.to(data.receiverId).to(data.senderId).emit("receive_message", newData);
        } catch (error) {
            console.error('Error processing message:', error);
            socket.emit('error', 'Failed to process message');
        }
    });

    socket.on('error', (error) => {
        console.error(`Socket error for user ${userId}:`, error);
    });
});




const router = require("../routes/user/userRoutes");
// const adminRouter = require("../routes/admin/adminUserRoutes");
const imageRouter = require("../routes/user/imageRoutes");
const matchRouter = require("../routes/user/matchesRoute");
const authRouter = require("../routes/user/authRoutes");
const locationRouter = require("../routes/user/locationRoutes");
const interestRouter = require("../routes/user/interestRoute");
const showTypeRouter = require("../routes/user/showTypeRoute");
const orientationRouter = require("../routes/user/sexualOrientationRoute");
const messageRouter = require("../routes/user/messageRoute");
const statusRouter = require("../routes/user/statusRoute");
const blockeUserRouter = require("../routes/user/blockUserRoutes");
const fileUploadRouter = require('../routes/user/upload.routes');
const { googleOAuth2Callback } = require("../controllers/user/googleAuthController");




// Protected routes - require authentication
app.use("/api/user/v1", authMiddleware, router)
// app.use("/api/admin/v1", adminRouter)
app.use("/api/image/v1", authMiddleware, imageRouter)
app.use("/api/matches/v1", authMiddleware, matchRouter)
app.use("/api/location/v1", authMiddleware, locationRouter)
app.use("/api/interest/v1", authMiddleware, interestRouter)
app.use("/api/showType/v1", authMiddleware, showTypeRouter)
app.use("/api/orientation/v1", authMiddleware, orientationRouter)
app.use("/api/messages/v1", authMiddleware, messageRouter)
app.use("/api/status/v1", authMiddleware, statusRouter)
app.use("/api/block/v1", authMiddleware, blockeUserRouter)
app.use("/api/upload/v1", authMiddleware, fileUploadRouter)

// Public routes - no authentication required
app.use("/api/auth/v1", authRouter)

// Google OAuth2 Callback (direct route)
app.post("/oauth2callback", googleOAuth2Callback);




server.listen(PORT, () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log(`🔗 OAuth Callback: http://localhost:${PORT}/oauth2callback`);
    console.log(`📡 CORS enabled for: ${corsOptions.origin}`);
    console.log(`🔐 Socket.io authentication enabled\n`);
});

// Graceful error handling
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
