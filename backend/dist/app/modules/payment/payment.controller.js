"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_js_1 = __importDefault(require("../../utils/catchAsync.js"));
const payment_service_js_1 = require("./payment.service.js");
const successfully = (0, catchAsync_js_1.default)(async (req, res, next) => {
    const email = req.query.email;
    const updateUserInfo = await payment_service_js_1.PaymentService.successfully(email);
    res.status(http_status_codes_1.default.OK).json(updateUserInfo);
});
exports.PaymentController = {
    successfully,
};
//# sourceMappingURL=payment.controller.js.map