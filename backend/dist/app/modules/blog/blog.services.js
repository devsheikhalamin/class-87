"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogServices = void 0;
const blog_model_1 = require("./blog.model");
const create = async (req) => {
    const blog = await blog_model_1.Blog.insertOne(req.body);
    return blog;
};
const update = async (req, id) => {
    const blog = await blog_model_1.Blog.findByIdAndUpdate(id, req.body);
    return blog;
};
exports.BlogServices = {
    create,
    update
};
//# sourceMappingURL=blog.services.js.map