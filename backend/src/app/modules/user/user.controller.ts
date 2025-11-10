import { userServices } from './user.services';
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { User, } from "./user.model";
import catchAsync from '../../utils/catchAsync.js';


const getUsers = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const users = await User.find({});

    res.status(httpStatus.OK).json({
        status: "Sacssfully",
        message: "all user Sacssfully",
        data: users
    });
})


const createUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {


    const user = await userServices.createUser(req, res)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user created successfully",
        user: user.user,
        payment: user.payment,

    });
})




export const userController = {
    getUsers,
    createUser
}