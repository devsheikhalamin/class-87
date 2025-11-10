"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const globalErrorHandler = (err, req, res, next) => {
    const statusCode = http_status_codes_1.default.INTERNAL_SERVER_ERROR;
    const ResponseError = {
        status: "",
        message: "",
        errors: [],
    };
    if (err.name == "ZodError") {
        const updateError = JSON.parse(err.message).map((error) => {
            return {
                path: error.path[0],
                message: error.message
            };
        });
        ResponseError.message = err.name;
        ResponseError.errors = updateError;
    }
    res.status(statusCode).json({ ...ResponseError, errors: err });
};
exports.globalErrorHandler = globalErrorHandler;
//# sourceMappingURL=globalErrorHandler.js.map