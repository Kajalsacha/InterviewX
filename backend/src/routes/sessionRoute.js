import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createSession,
  endSession,
  getActiveSessions,
  getMyRecentSessions,
  getSessionById,
  joinSession,
} from "../controllers/sessionController.js";

const router = express.Router();

/**
 * @route   POST /api/sessions
 * @desc    Create a new session
 * @access  Private
 */
router.post("/", protect, createSession);

/**
 * @route   GET /api/sessions/active
 * @desc    Get all active sessions
 * @access  Private
 */
router.get("/active", protect, getActiveSessions);

/**
 * @route   GET /api/sessions/my-recent
 * @desc    Get logged-in user's completed sessions
 * @access  Private
 */
router.get("/my-recent", protect, getMyRecentSessions);

/**
 * @route   GET /api/sessions/:id
 * @desc    Get session by ID
 * @access  Private
 */
router.get("/:id", protect, getSessionById);

/**
 * @route   POST /api/sessions/:id/join
 * @desc    Join a session
 * @access  Private
 */
router.post("/:id/join", protect, joinSession);

/**
 * @route   POST /api/sessions/:id/end
 * @desc    End a session (host only)
 * @access  Private
 */
router.post("/:id/end", protect, endSession);

export default router;
