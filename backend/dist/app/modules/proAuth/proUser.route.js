"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProUserRoute = void 0;
const express_1 = require("express");
const proUser_controller_1 = require("./proUser.controller");
const router = (0, express_1.Router)();
router.post("/proUser-create", proUser_controller_1.proUserController.create);
exports.ProUserRoute = router;
//# sourceMappingURL=proUser.route.js.map