// Schema/UsersChat.js
const mongoose = require("mongoose");

/**
 * We use a deterministic string room/conversation id:
 *   const [a,b] = [email1.toLowerCase(), email2.toLowerCase()].sort();
 *   roomId = `${a}__${b}`;
 * This avoids needing a separate "Conversations" collection.
 */
const UsersChatSchema = new mongoose.Schema(
  {
    conversationId: { type: String, index: true, required: true }, // e.g., "a@x.com__b@y.com"
    senderEmail: { type: String, index: true, required: true },
    receiverEmail: { type: String, index: true, required: true },
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true } // createdAt, updatedAt
);

module.exports = mongoose.model("UsersChat", UsersChatSchema);
