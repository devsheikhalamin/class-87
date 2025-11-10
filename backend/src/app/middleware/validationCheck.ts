import { NextFunction, Request, Response } from "express";



export const ValidationCheck = (schema: any) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        try {
            req.body = await schema.parseAsync(req.body);
            next();
        } catch (error) {
            next(error)
        }





    }
}
