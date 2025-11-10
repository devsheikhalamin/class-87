"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createShortAccessToken = exports.verifyAccessToken = exports.createAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createAccessToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, " my_secret", {
        expiresIn: "1h"
    });
};
exports.createAccessToken = createAccessToken;
const verifyAccessToken = (token) => {
    return jsonwebtoken_1.default.verify(token, " my_secret");
};
exports.verifyAccessToken = verifyAccessToken;
const createShortAccessToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, " my_secret", {
        expiresIn: "15m"
    });
};
exports.createShortAccessToken = createShortAccessToken;
//# sourceMappingURL=accessToken.js.map