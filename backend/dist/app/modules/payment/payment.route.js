"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentRoute = void 0;
const express_1 = require("express");
const payment_controller_1 = require("./payment.controller");
const router = (0, express_1.Router)();
router.post('/successfully', payment_controller_1.PaymentController.successfully);
exports.PaymentRoute = router;
//# sourceMappingURL=payment.route.js.map