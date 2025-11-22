import mongoose, { Schema, Document } from "mongoose";

export type AbsenceReason = "SICK" | "VACATION" | "PERMISSION" | "OTHER";

export interface ITrainerAbsence extends Document {
  trainerId: mongoose.Types.ObjectId;
  date: Date;
  reason: AbsenceReason;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TrainerAbsenceSchema = new Schema<ITrainerAbsence>({
  trainerId: { type: Schema.Types.ObjectId, ref: "Trainer", required: true },
  date: { type: Date, required: true },
  reason: {
    type: String,
    enum: ["SICK", "VACATION", "PERMISSION", "OTHER"],
    required: true,
  },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.TrainerAbsence ||
  mongoose.model<ITrainerAbsence>("TrainerAbsence", TrainerAbsenceSchema);
