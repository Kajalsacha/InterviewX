import express from "express";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";

import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";

import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoute.js";

const app = express();
const __dirname = path.resolve();

/* =======================
   GLOBAL MIDDLEWARE
======================= */



// parse JSON body
app.use(express.json());

// parse cookies (JWT stored in cookies)
app.use(cookieParser());

// CORS – allow frontend to send cookies
app.use(
  cors({
    origin: ENV.CLIENT_URL, // e.g. http://localhost:5173
    credentials: true,      // ✅ allows cookies to be sent
  })
);

/* =======================
   ROUTES
======================= */

// auth (login, register, me, logout)
app.use("/api/auth", authRoutes);

// chat routes (protected internally)
app.use("/api/chat", chatRoutes);

// session routes (protected internally)
app.use("/api/sessions", sessionRoutes);







// health check
app.get("/health", (req, res) => {
  res.status(200).json({ msg: "API is up and running 🚀" });
});

/* =======================
   PRODUCTION BUILD
======================= */
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

/* =======================
   START SERVER
======================= */
const startServer = async () => {
  try {
    await connectDB();

    app.listen(ENV.PORT, () => {
      console.log(`🚀 Server running on port ${ENV.PORT}`);
    });
  } catch (error) {
    console.error("💥 Error starting the server:", error);
  }
};

startServer();
