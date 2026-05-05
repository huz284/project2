import mongoose, { Document, Schema } from "mongoose";

export interface ILike extends Document {
  postId: string;
  userId: string;
}

const LikeSchema = new Schema<ILike>(
  {
    postId: { type: String, required: true },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);

export const Like = mongoose.models.Like || mongoose.model<ILike>("Like", LikeSchema);
