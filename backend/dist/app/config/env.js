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
        "PORT",
        "DB_URI",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USERNAME",
        "SMTP_PASS",
        "PAYMENT_BACKEND_SACSSFULLY_URL",
        "PAYMENT_BACKEND_CANCEL_URL",
        "PAYMENT_BACKEND_FAIL_URL"
    ];
    requireVers.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`missing required environment variable ${key}`);
        }
    });
    return {
        PORT: process.env.PORT,
        DB_URI: process.env.DB_URI,
        EMAIL: {
            SMTP_HOST: process.env.SMTP_HOST,
            SMTP_PORT: process.env.SMTP_PORT,
            SMTP_USERNAME: process.env.SMTP_USERNAME,
            SMTP_PASS: process.env.SMTP_PASS,
        },
        PAYMENT: {
            PAYMENT_BACKEND_SACSSFULLY_URL: process.env.PAYMENT_BACKEND_SACSSFULLY_URL,
            PAYMENT_BACKEND_CANCEL_URL: process.env.PAYMENT_BACKEND_CANCEL_URL,
            PAYMENT_BACKEND_FAIL_URL: process.env.PAYMENT_BACKEND_FAIL_URL,
        }
    };
};
exports.envVars = envFUll();
//# sourceMappingURL=env.js.map