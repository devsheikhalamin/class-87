"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogRoute = void 0;
const express_1 = require("express");
const blog_controller_1 = require("./blog.controller");
const router = (0, express_1.Router)();
router.get("/all", blog_controller_1.blogController.blogs);
router.post("/create", blog_controller_1.blogController.create);
router.post("/update/:id", blog_controller_1.blogController.update);
router.get("/single-blog/:id", blog_controller_1.blogController.singleBlog);
exports.blogRoute = router;
//# sourceMappingURL=blog.route.js.map