"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.proAuthController = void 0;
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const proAuth_model_1 = require("./proAuth.model");
const login = (0, catchAsync_1.default)(async (req, res, next) => {
    const isEmailExist = await proAuth_model_1.ProUser.find({ email: req.body.email });
    // Controller logic for creating a pro user
    res.status(201).json({
        status: "successfully",
        message: "Pro logged successfully",
        isEmailExist,
    });
});
exports.proAuthController = {
    login,
};
//# sourceMappingURL=proAuth.controller.js.map