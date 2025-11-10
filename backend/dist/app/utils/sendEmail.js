"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const ejs_1 = __importDefault(require("ejs"));
const path_1 = __importDefault(require("path"));
const env_1 = require("../config/env");
const sendEmail = async (emailInfo, templateData) => {
    //  email sending with templates
    // const __filename = fileURLToPath("import.meta", );
    // const __dirname = path.dirname(__filename);
    const templatePath = path_1.default.join(__dirname, emailInfo.fileName);
    const html = await ejs_1.default.renderFile(templatePath, templateData);
    const transporter = nodemailer_1.default.createTransport({
        host: env_1.envVars.EMAIL.SMTP_HOST,
        port: env_1.envVars.EMAIL.SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: env_1.envVars.EMAIL.SMTP_USERNAME,
            pass: env_1.envVars.EMAIL.SMTP_PASS,
        },
    });
    try {
        const info = await transporter.sendMail({
            from: `"Advance Blog"<${emailInfo.from}>`,
            to: emailInfo.to,
            subject: emailInfo.subject,
            html: html
        });
    }
    catch (error) {
        console.log(error);
    }
};
exports.sendEmail = sendEmail;
//# sourceMappingURL=sendEmail.js.map