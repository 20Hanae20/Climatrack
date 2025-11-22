import mongoose, { Schema, Document } from "mongoose";

export type NotificationType =
  | "EXAM"
  | "TRAINER_ABSENCE"
  | "SCHEDULE_UPDATE"
  | "ANNOUNCEMENT"
  | "ATTENDANCE_ALERT";

export interface INotification extends Document {
  userId: mongoose.Types.ObjectId;
  type: NotificationType;
  title: string;
  message: string;
  relatedId?: string;
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  type: {
    type: String,
    enum: [
      "EXAM",
      "TRAINER_ABSENCE",
      "SCHEDULE_UPDATE",
      "ANNOUNCEMENT",
      "ATTENDANCE_ALERT",
    ],
    required: true,
  },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedId: { type: String },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);
