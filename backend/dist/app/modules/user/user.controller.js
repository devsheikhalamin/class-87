"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const user_services_1 = require("./user.services");
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const user_model_1 = require("./user.model");
const catchAsync_js_1 = __importDefault(require("../../utils/catchAsync.js"));
const getUsers = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const users = await user_model_1.User.find({});
    res.status(http_status_codes_1.default.OK).json({
        status: "Sacssfully",
        message: "all user Sacssfully",
        data: users
    });
});
const createUser = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const user = await user_services_1.userServices.createUser(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "user created successfully",
        user: user.user,
        payment: user.payment,
    });
});
exports.userController = {
    getUsers,
    createUser
};
//# sourceMappingURL=user.controller.js.map