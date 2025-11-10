"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProAuthRoute = void 0;
const express_1 = require("express");
const proAuth_controller_1 = require("./proAuth.controller");
const router = (0, express_1.Router)();
router.post("/login", proAuth_controller_1.proAuthController.login);
exports.ProAuthRoute = router;
//# sourceMappingURL=proAuth.route.js.map