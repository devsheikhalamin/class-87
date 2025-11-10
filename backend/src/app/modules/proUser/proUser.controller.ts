import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { ProUser } from "./proUser.model";

const create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const response = await ProUser.insertOne(req.body);

    // Controller logic for creating a pro user
    res.status(201).json({
        message: "Pro user created successfully",
        data: response,
    });
})

export const proUserController = {
    create,
}