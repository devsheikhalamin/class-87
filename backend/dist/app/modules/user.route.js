"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
const express_1 = require("express");
const user_controller_js_1 = require("./user/user.controller.js");
const validationCheck_1 = require("../middleware/validationCheck");
const user_validation_1 = require("./user/user.validation");
const authCheck_js_1 = require("../middleware/authCheck.js");
const router = (0, express_1.Router)();
router.get('/all-users', authCheck_js_1.authCheck, user_controller_js_1.userController.getUsers);
router.post('/create-user', (0, validationCheck_1.ValidationCheck)(user_validation_1.createUserValidation), user_controller_js_1.userController.createUser);
exports.userRoute = router;
//# sourceMappingURL=user.route.js.map