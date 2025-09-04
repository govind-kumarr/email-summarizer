import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema({
  fileName: String,
  mimeType: String,
  size: Number,
  attachmentId: String,
});

const bodySchema = new mongoose.Schema({
  plain: { type: String },
  html: { type: String },
  fallback: {
    type: {
      type: String,
    },
    content: { type: String },
  },
});

const messageSchema = new mongoose.Schema(
  {
    senderEmail: { type: String, required: true },
    senderName: { type: String },
    snippet: { type: String },
    subject: { type: String },
    body: { type: bodySchema, required: true },
    recievedAt: { type: Date },
    messageId: { type: String, required: true, unique: true },
    googleUserId: { type: String, required: true },
    attachments: [attachmentSchema],
    evaluated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const MessageModel =
  mongoose.models.messages || mongoose.model("messages", messageSchema);

export default MessageModel;
