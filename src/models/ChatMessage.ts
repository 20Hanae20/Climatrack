import mongoose, { Schema, Document } from "mongoose";
import { UserRole } from "./User";

export interface IChatMessage extends Document {
  userId: mongoose.Types.ObjectId;
  role: UserRole;
  message: string;
  response?: string;
  context?: string;
  createdAt: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  role: { type: String, enum: ["STUDENT", "TRAINER", "ADMIN"], required: true },
  message: { type: String, required: true },
  response: { type: String },
  context: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ChatMessage ||
  mongoose.model<IChatMessage>("ChatMessage", ChatMessageSchema);
