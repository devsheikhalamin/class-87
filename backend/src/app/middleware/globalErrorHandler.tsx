import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {

    const statusCode = httpStatus.INTERNAL_SERVER_ERROR;

    const ResponseError = {
        status: "",
        message: "",
        errors: [],
    }

    if (err.name == "ZodError") {


        const updateError = JSON.parse(err.message).map((error: any) => {
            return {
                path: error.path[0],
                message: error.message
            }
        })
        ResponseError.message = err.name;
        ResponseError.errors = updateError;
    }




    res.status(statusCode).json({ ...ResponseError, errors: err })
}