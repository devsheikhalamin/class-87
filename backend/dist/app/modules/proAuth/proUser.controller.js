"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.proUserController = void 0;
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const proUser_model_1 = require("./proUser.model");
const create = (0, catchAsync_1.default)(async (req, res, next) => {
    const response = await proUser_model_1.ProUser.insertOne(req.body);
    // Controller logic for creating a pro user
    res.status(201).json({
        message: "Pro user created successfully",
        data: response,
    });
});
exports.proUserController = {
    create,
};
//# sourceMappingURL=proUser.controller.js.map