import mongoose from "mongoose";

const evaluatedMessageSchema = new mongoose.Schema(
  {
    messageId: { type: String, required: true, unique: true },
    summary: { type: String, required: true },
    tags: { type: [String], default: [] },
    education: {
      type: [
        {
          degree: { type: String },
          institution: { type: String },
          graduationYear: { type: Number },
        },
      ],
      default: [],
    },
    experience: {
      type: [
        {
          title: { type: String },
          company: { type: String },
          startDate: { type: Date },
          endDate: { type: Date },
          description: { type: String },
        },
      ],
      default: [],
    },
    applicationName: { type: String, default: "" },
  },
  { timestamps: true }
);

const EvaluatedMessageModel =
  mongoose.models.evaluated_messages ||
  mongoose.model("evaluated_messages", evaluatedMessageSchema);

export default EvaluatedMessageModel;
