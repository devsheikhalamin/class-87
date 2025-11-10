"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.envVars = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const envFUll = () => {
    const requireVers = [
        "PORT"
    ];
    requireVers.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`missing required environment variable ${key}`);
        }
    });
    return {
        PORT: process.env.PORT
    };
};
exports.envVars = envFUll();
//# sourceMappingURL=env.js.map