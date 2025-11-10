"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../user/user.model");
const accessToken_1 = require("../../utils/accessToken");
const generateOtp_1 = require("../../utils/generateOtp");
const password_1 = require("../../utils/password");
const sendEmail_1 = require("../../utils/sendEmail");
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await user_model_1.User.findOne({ email: email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email not fount"
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "Password not fount"
        });
    }
    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    const accessToken = (0, accessToken_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
const me = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        });
    }
    const isVerify = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    return isVerify;
};
const sendOtp = async (req, res) => {
    const user = await user_model_1.User.findOne({ email: req.body.email });
    const otp = (0, generateOtp_1.generateOtp)();
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        });
    }
    // set email to this user document
    const updatedUser = await user_model_1.User.updateOne({ email: user?.email }, { $set: { otp } });
    const accessToken = (0, accessToken_1.createShortAccessToken)({
        email: user?.email,
    });
    try {
        const emailInfo = {
            fileName: "otpMail.ejs",
            from: "dev.alamin100@gmail.com",
            to: user?.email,
            subject: "Hello ✔ Reset password OTP"
        };
        const templateData = {
            appName: "Advance Blog",
            name: user?.name,
            otp: otp,
        };
        await (0, sendEmail_1.sendEmail)(emailInfo, templateData);
    }
    catch (error) {
        console.log(error);
    }
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
const verifyOtp = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "invalied user ",
        });
    }
    const isVerify = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    if (!isVerify) {
        res.status(401).json({
            status: "error",
            message: " Unauthorized user  ",
        });
    }
    const user = await user_model_1.User.findOne({ email: isVerify.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        });
    }
    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: "otp does not match",
        });
    }
    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium,
        role: user?.role,
    };
    const accessToken = (0, accessToken_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
};
const updatePassword = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "invalied user ",
        });
    }
    const isVerify = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    if (!isVerify) {
        res.status(401).json({
            status: "error",
            message: " Unauthorized user  ",
        });
    }
    const user = await user_model_1.User.findOne({ email: isVerify.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        });
    }
    await user_model_1.User.findByIdAndUpdate(user?._id, { password: await (0, password_1.encryptPassword)(req.body.password), otp: null });
    res.clearCookie("accessToken");
};
exports.authServices = {
    login,
    me,
    sendOtp,
    verifyOtp,
    updatePassword,
};
//# sourceMappingURL=auth.services.js.map