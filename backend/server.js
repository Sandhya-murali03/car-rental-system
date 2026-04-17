require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const http = require("http");
const morgan = require("morgan");
const { Server } = require("socket.io");

// DB connection
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const walletRoutes = require("./routes/walletRoutes");

const app = express();
const server = http.createServer(app);

// ================= CONNECT DATABASE =================
connectDB();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

// ================= ROUTES =================

app.get("/", (req, res) => {
  res.send("🚗 Car Rental API Running");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend working properly"
  });
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Wallet Routes
app.use("/api/wallet", walletRoutes);

// ================= SOCKET.IO =================

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {

  console.log("Client connected:", socket.id);

  socket.on("join_booking", (bookingId) => {
    socket.join(bookingId);
  });

  socket.on("update_location", (data) => {
    io.to(data.bookingId).emit("location_update", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });

});

// ================= SERVER =================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});