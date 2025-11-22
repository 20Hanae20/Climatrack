import mongoose, { Schema, Document } from "mongoose";

export interface IFaceRecognition extends Document {
  studentId: mongoose.Types.ObjectId;
  embedding: string;
  registeredAt: Date;
  updatedAt: Date;
}

const FaceRecognitionSchema = new Schema<IFaceRecognition>({
  studentId: {
    type: Schema.Types.ObjectId,
    ref: "Student",
    required: true,
    unique: true,
  },
  embedding: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.FaceRecognition ||
  mongoose.model<IFaceRecognition>("FaceRecognition", FaceRecognitionSchema);
