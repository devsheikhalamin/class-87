import nodemailer from "nodemailer";

import ejs from "ejs";
import path from "path";
import { envVars } from "../config/env";
export const sendEmail = async (emailInfo: any, templateData: any) => {

    //  email sending with templates

    // const __filename = fileURLToPath("import.meta", );
    // const __dirname = path.dirname(__filename);
    const templatePath = path.join(__dirname, emailInfo.fileName);

    const html = await ejs.renderFile(templatePath, templateData);
    const transporter = nodemailer.createTransport({
        host: envVars.EMAIL.SMTP_HOST,
        port: envVars.EMAIL.SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: envVars.EMAIL.SMTP_USERNAME,
            pass: envVars.EMAIL.SMTP_PASS,
        },
    } as nodemailer.TransportOptions);

    try {
        const info = await transporter.sendMail({
            from: `"Advance Blog"<${emailInfo.from}>`,
            to: emailInfo.to,
            subject: emailInfo.subject,
            html: (html as string)
        });
    } catch (error) {
        console.log(error);

    }
}