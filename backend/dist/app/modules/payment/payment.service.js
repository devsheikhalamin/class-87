"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const user_model_1 = require("../user/user.model");
const successfully = async (email) => {
    const updateUser = await user_model_1.User.updateOne({
        email,
    }, {
        isPremium: true
    });
    // console.log(createdUser);
    return {
        status: "Sacssfully",
        message: "Payment successfully added",
    };
};
exports.PaymentService = {
    successfully
};
//# sourceMappingURL=payment.service.js.map