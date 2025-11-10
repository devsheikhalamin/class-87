"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const Category_services_1 = require("./Category.services");
const Category_model_1 = require("./Category.model");
const create = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await Category_services_1.CategoryServices.create(req);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "Create in Sacssfully",
        data,
    });
});
const update = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await Category_services_1.CategoryServices.update(req, req.params.id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "Category update in Sacssfully",
        data,
    });
});
const catDelete = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await Category_model_1.Category.findByIdAndDelete(req.params.id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "Category delete Sacssfully",
        data,
    });
});
const allCategories = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await Category_model_1.Category.find({});
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "allCategories in Sacssfully",
        data,
    });
});
const viewCategory = (0, catchAsync_1.default)(async (req, res, next) => {
    const id = req.params.id;
    const data = await Category_model_1.Category.findById(id);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "data retrieved Sacssfully",
        data,
    });
});
exports.categoryController = {
    create,
    update,
    catDelete,
    allCategories,
    viewCategory,
};
//# sourceMappingURL=Category.controller.js.map