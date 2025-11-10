import type { Request, Response } from "express";
import { IAuth } from "./auth.interface";
import bcrypt from "bcryptjs";
import { User } from "../user/user.model";
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken";
import { generateOtp } from "../../utils/generateOtp";
import { JwtPayload } from "jsonwebtoken";
import { encryptPassword } from "../../utils/password";
import { sendEmail } from "../../utils/sendEmail";

const login = async (payload: IAuth, res: Response) => {
    const { email, password } = payload;


    const isUserExist = await User.findOne({ email: email })


    if (!isUserExist) {

        res.status(400).json({
            status: "error",
            message: "email not fount"
        })
    }

    const isPasswordMatch = await bcrypt.compare(password, (isUserExist?.password as string));

    if (!isPasswordMatch) {

        res.status(400).json({
            status: "error",
            message: "Password not fount"
        })
    }


    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,

    }

    const accessToken = createAccessToken(tokenPayload)

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    })

    return {
        accessToken,
    };
}

const me = async (req: Request, res: Response) => {
    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        })
    }


    const isVerify = verifyAccessToken(isAccessToken)

    return isVerify;

}

const sendOtp = async (req: Request, res: Response) => {

    const user = await User.findOne({ email: req.body.email });
    const otp = generateOtp();


    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        })
    }

    // set email to this user document

    const updatedUser = await User.updateOne(
        { email: user?.email },
        { $set: { otp } }
    )


    const accessToken = createShortAccessToken({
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

        await sendEmail(emailInfo, templateData)
    } catch (error) {
        console.log(error);

    }


    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });

    return {
        accessToken,
    };
}

const verifyOtp = async (req: Request, res: Response) => {

    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "invalied user ",
        })
    }

    const isVerify = verifyAccessToken(isAccessToken)
    if (!isVerify) {
        res.status(401).json({
            status: "error",
            message: " Unauthorized user  ",
        })
    }


    const user = await User.findOne({ email: (isVerify as JwtPayload).email });


    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",

        })
    }

    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: "otp does not match",
        })
    }


    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium,
        role: user?.role,
    }

    const accessToken = createAccessToken(tokenPayload)

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    })
}

const updatePassword = async (req: Request, res: Response) => {

    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "invalied user ",
        })
    }

    const isVerify = verifyAccessToken(isAccessToken)
    if (!isVerify) {
        res.status(401).json({
            status: "error",
            message: " Unauthorized user  ",
        })
    }


    const user = await User.findOne({ email: (isVerify as JwtPayload).email });


    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",

        })
    }

    await User.findByIdAndUpdate(user?._id, { password: await encryptPassword(req.body.password), otp: null })


    res.clearCookie("accessToken");
}

export const authServices = {
    login,
    me,
    sendOtp,
    verifyOtp,
    updatePassword,
}