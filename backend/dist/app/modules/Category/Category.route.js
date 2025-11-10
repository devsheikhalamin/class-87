"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRoute = void 0;
const express_1 = require("express");
const Category_controller_1 = require("./Category.controller");
const router = (0, express_1.Router)();
router.post("/create", Category_controller_1.categoryController.create);
router.post("/update/:id", Category_controller_1.categoryController.update);
router.post("/delete/:id", Category_controller_1.categoryController.catDelete);
router.get("/all-categories", Category_controller_1.categoryController.allCategories);
router.get("/view-category/:id", Category_controller_1.categoryController.viewCategory);
exports.categoryRoute = router;
//# sourceMappingURL=Category.route.js.map