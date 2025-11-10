"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryServices = void 0;
const Category_model_1 = require("./Category.model");
const create = async (req) => {
    const createCategory = Category_model_1.Category.insertOne(req.body);
    return createCategory;
};
const update = async (req, id) => {
    const createCategory = Category_model_1.Category.findByIdAndUpdate(id, req.body);
    return createCategory;
};
exports.CategoryServices = {
    create,
    update,
};
//# sourceMappingURL=Category.services.js.map