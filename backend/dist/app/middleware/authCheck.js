"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authCheck = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authCheck = (req, res, next) => {
    const accessToken = req.cookies?.accessToken;
    if (!accessToken) {
        res.status(400).json({
            status: "error",
            message: "token not found"
        });
    }
    const checkToken = jsonwebtoken_1.default.verify(accessToken, "secret");
    console.log(checkToken);
    next();
};
exports.authCheck = authCheck;
//# sourceMappingURL=authCheck.js.map