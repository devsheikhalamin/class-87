
import httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { CategoryServices } from './Category.services';
import { Category } from './Category.model';


const create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await CategoryServices.create(req)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "Create in Sacssfully",
        data,

    });
});

const update = catchAsync(async (req: Request, res: Response, next: NextFunction) => {


    const data = await CategoryServices.update(req, (req.params.id as string))

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "Category update in Sacssfully",
        data,

    });
});

const catDelete = catchAsync(async (req: Request, res: Response, next: NextFunction) => {


    const data = await Category.findByIdAndDelete(req.params.id)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "Category delete Sacssfully",
        data,

    });
});

const allCategories = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await Category.find({})

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "allCategories in Sacssfully",
        data,

    });
});


const viewCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;
    const data = await Category.findById(id)
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "data retrieved Sacssfully",
        data,

    });
});


export const categoryController = {
    create,
    update,
    catDelete,
    allCategories,
    viewCategory,
}