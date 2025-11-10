"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const user_model_1 = require("./user.model");
const password_1 = require("../../utils/password");
const sslcommarze_1 = require("../../utils/sslcommarze/sslcommarze");
const createUser = async (req, res) => {
    const createdUser = await user_model_1.User.insertOne({
        ...req.body,
        password: await (0, password_1.encryptPassword)(req.body.password)
    });
    // console.log(createdUser);
    const payment = await (0, sslcommarze_1.sslCommarze)({
        name: createdUser.name,
        email: createdUser.email,
    });
    return {
        user: createdUser,
        payment: {
            status: payment.status,
            GatewayPageURL: payment.GatewayPageURL,
        }
    };
};
exports.userServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map