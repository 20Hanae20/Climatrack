import mongoose, { Schema, Document } from "mongoose";

export interface ITrainer extends Document {
  userId: mongoose.Types.ObjectId;
  department?: string;
  specialization?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TrainerSchema = new Schema<ITrainer>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  department: { type: String },
  specialization: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Trainer ||
  mongoose.model<ITrainer>("Trainer", TrainerSchema);
