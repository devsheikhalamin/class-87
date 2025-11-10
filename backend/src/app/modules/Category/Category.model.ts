
import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "title is required"],
            trim: true,
            minlength: [3, "title must be at least 3 characters long"]

        },
    },

    { Timestamp: true, versionKey: "" },
);

export const Category = mongoose.model("Category", CategorySchema)