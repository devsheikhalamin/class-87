import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        subTitle: {
            type: String,
            required: [true, "Sub-title is required"],
            trim: true,
        },
        details: {
            type: String,
            required: [true, "Details are required"],
            trim: true,
        },
        imageUrl: {
            type: String,
            required: [true, "Image URL is required"],
            trim: true,
        },
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: [true, "Category is required"],
        },
    },
    {
        timestamps: true, // ✅ auto-creates createdAt & updatedAt

    }
);

export const Blog = mongoose.model("Blog", blogSchema);
