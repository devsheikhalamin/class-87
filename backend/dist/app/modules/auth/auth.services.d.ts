import type { Request, Response } from "express";
import { IAuth } from "./auth.interface";
import { JwtPayload } from "jsonwebtoken";
export declare const authServices: {
    login: (payload: IAuth, res: Response) => Promise<{
        accessToken: string;
    }>;
    me: (req: Request, res: Response) => Promise<string | JwtPayload>;
    sendOtp: (req: Request, res: Response) => Promise<{
        accessToken: string;
    }>;
    verifyOtp: (req: Request, res: Response) => Promise<void>;
    updatePassword: (req: Request, res: Response) => Promise<void>;
};
//# sourceMappingURL=auth.services.d.ts.map