import mongoose, { Document, Schema } from "mongoose";

export interface IComment extends Document {
  content: string;
  authorName: string;
}

const CommentSchema = new Schema<IComment>(
  {
    content: { type: String, required: true },
    authorName: { type: String, required: true },
  },
  { timestamps: true }
);

export const Comment = mongoose.models.Comment || mongoose.model<IComment>("Comment", CommentSchema);
