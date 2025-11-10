import httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { CategoryServices } from '../Category/Category.services';
import { BlogServices } from './blog.services';
import { Blog } from './blog.model';

const create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const data = await BlogServices.create(req);

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: " blog added Sacssfully",
        data,

    });
});

const blogs = catchAsync(async (req: Request, res: Response, next: NextFunction) => {


    const data = await Blog.find({}).populate('category');

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "blog added Sacssfully",
        data,

    });
});

const update = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;

    const data = await BlogServices.update(req, (req.params.id as string))

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: " blog updated Sacssfully",
        data,

    });
});

const singleBlog = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id

    const data = await Blog.findById(id).populate('category');

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: " blog retrieved Sacssfully",
        data,

    });
});


export const blogController = {
    create,
    update,
    blogs,
    singleBlog,
}