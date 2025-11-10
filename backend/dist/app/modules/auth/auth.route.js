"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoute = void 0;
const express_1 = require("express");
const auth_controller_js_1 = require("./auth.controller.js");
const router = (0, express_1.Router)();
router.post('/login', auth_controller_js_1.authController.login);
router.get('/me', auth_controller_js_1.authController.me);
router.post('/logout', auth_controller_js_1.authController.logout);
router.post('/send-otp', auth_controller_js_1.authController.sendOtp);
router.post('/verify-otp', auth_controller_js_1.authController.verifyOtp);
router.post('/update-password', auth_controller_js_1.authController.updatePassword);
exports.authRoute = router;
//# sourceMappingURL=auth.route.js.map