import mongoose from "mongoose";

const integrationSchema = new mongoose.Schema(
  {
    googleUserId: { type: String, required: true, unique: true },
    provider: { type: String, required: true, default: "google" },
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: false,
      default: null,
    },
    expiresAt: { type: Date, required: true },
    emailAddress: { type: String, required: true },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

const IntegrationModel =
  mongoose.models.integrations ||
  mongoose.model("integrations", integrationSchema);

export default IntegrationModel;
