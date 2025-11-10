
import dotenv from "dotenv";

dotenv.config();

type EnvType = {
    PORT: string,
    DB_URI: string,
    EMAIL: {
        SMTP_HOST: string,
        SMTP_PORT: string,
        SMTP_USERNAME: string,
        SMTP_PASS: string,
    },
    PAYMENT: {
        PAYMENT_BACKEND_SACSSFULLY_URL: string,
        PAYMENT_BACKEND_CANCEL_URL: string,
        PAYMENT_BACKEND_FAIL_URL: string
    }
}

const envFUll = (): EnvType => {
    const requireVers: string[] = [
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
    requireVers.forEach((key: string) => {
        if (!process.env[key]) {
            throw new Error(`missing required environment variable ${key}`);
        }
    })
    return {
        PORT: process.env.PORT as string,
        DB_URI: process.env.DB_URI as string,
        EMAIL: {
            SMTP_HOST: process.env.SMTP_HOST as string,
            SMTP_PORT: process.env.SMTP_PORT as string,
            SMTP_USERNAME: process.env.SMTP_USERNAME as string,
            SMTP_PASS: process.env.SMTP_PASS as string,
        },
        PAYMENT: {
            PAYMENT_BACKEND_SACSSFULLY_URL: process.env.PAYMENT_BACKEND_SACSSFULLY_URL as string,
            PAYMENT_BACKEND_CANCEL_URL: process.env.PAYMENT_BACKEND_CANCEL_URL as string,
            PAYMENT_BACKEND_FAIL_URL: process.env.PAYMENT_BACKEND_FAIL_URL as string,
        }
    }
}

export const envVars = envFUll();