import { chatClient } from "../lib/stream.js";

export async function getStreamToken(req, res) {
  try {
    // ✅ use JWT user (_id) as Stream user id
    const userId = req.user._id.toString();

    const token = chatClient.createToken(userId);

    res.status(200).json({
      token,
      userId,
      userName: req.user.name,
      userImage: null, // optional (you can add later)
    });
  } catch (error) {
    console.log("Error in getStreamToken controller:", error);
    res.status(500).json({ message: "Failed to generate Stream token" });
  }
}
