import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import catchAsync from '../../utils/catchAsync.js';
import { PaymentService } from "./payment.service.js";

const successfully = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const email = req.query.email;

    const updateUserInfo = await PaymentService.successfully(email as string)

    res.status(httpStatus.OK).json(updateUserInfo);
})

export const PaymentController = {
    successfully,
}