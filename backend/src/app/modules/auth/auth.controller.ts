import httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { authServices } from './auth.services';
import { ProUser } from '../proUser/proUser.model';



const login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const isEmailExist = await ProUser.find({ email: req.body.email });
    res.status(201).json({
        status: "Sacssfully",
        message: "ProUser logged in Sacssfully",
        isEmailExist,

    });
});


const me = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const data = await authServices.me(req, res)
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user is logged in me ",
        data,

    });
});

const logout = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    res.clearCookie("accessToken");
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user is logged out Sacssfully ",


    });
})

const sendOtp = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const otpSend = await authServices.sendOtp(req, res)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "otp send Sacssfully ",


    });
})


const verifyOtp = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const otpSend = await authServices.verifyOtp(req, res)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "otp verified Sacssfully ",


    });
})

const updatePassword = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const otpSend = await authServices.updatePassword(req, res)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "password updated Sacssfully ",


    });
})





export const authController = {
    login,
    me,
    logout,
    sendOtp,
    verifyOtp,
    updatePassword,
}