import { Schema } from "mongoose";

const opts = (collection: string) => ({ collection, timestamps: true });

export const UserSchema = new Schema(
  {
    name: { type: String, default: "Admin" },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    role: { type: String, default: "admin" },
    active: { type: Boolean, default: true },
  },
  opts("users"),
);

export const ProgramSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    status: {
      type: String,
      enum: ["ongoing", "completed"],
      default: "ongoing",
    },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  opts("programs"),
);

export const NewsSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    kind: { type: String, enum: ["news", "event"], default: "news" },
    eventDate: { type: String, default: "" },
    body: { type: String, default: "" },
    image: { type: String, default: "" },
    published: { type: Boolean, default: true },
  },
  opts("news"),
);

export const GallerySchema = new Schema(
  {
    caption: { type: String, default: "" },
    image: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  opts("gallery"),
);

export const MessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, default: "", trim: true, maxlength: 200 },
    phone: { type: String, default: "", trim: true, maxlength: 40 },
    message: { type: String, required: true, maxlength: 4000 },
  },
  opts("messages"),
);

export const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  opts("settings"),
);
