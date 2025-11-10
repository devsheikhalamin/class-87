"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const blog_services_1 = require("./blog.services");
const blog_model_1 = require("./blog.model");
const create = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await blog_services_1.BlogServices.create(req);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: " blog added Sacssfully",
        data,
    });
});
const blogs = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await blog_model_1.Blog.find({}).populate('category');
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "blog added Sacssfully",
        data,
    });
});
const update = (0, catchAsync_1.default)(async (req, res, next) => {
    const id = req.params.id;
    const data = await blog_services_1.BlogServices.update(req, req.params.id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: " blog updated Sacssfully",
        data,
    });
});
const singleBlog = (0, catchAsync_1.default)(async (req, res, next) => {
    const id = req.params.id;
    const data = await blog_model_1.Blog.findById(id).populate('category');
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: " blog retrieved Sacssfully",
        data,
    });
});
exports.blogController = {
    create,
    update,
    blogs,
    singleBlog,
};
//# sourceMappingURL=blog.controller.js.map