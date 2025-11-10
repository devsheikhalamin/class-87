"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const CategorySchema = new mongoose_1.default.Schema({
    title: {
        type: String,
        required: [true, "title is required"],
        trim: true,
        minlength: [3, "title must be at least 3 characters long"]
    },
}, { Timestamp: true, versionKey: "" });
exports.Category = mongoose_1.default.model("Category", CategorySchema);
//# sourceMappingURL=Category.model.js.map