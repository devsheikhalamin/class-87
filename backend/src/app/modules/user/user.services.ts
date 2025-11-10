
import { Request, Response } from "express";
import { User } from "./user.model";
import { encryptPassword } from "../../utils/password";
import { sslCommarze } from "../../utils/sslcommarze/sslcommarze";



const createUser = async (req: Request, res: Response) => {

    const createdUser = await User.insertOne({
        ...req.body,
        password: await encryptPassword(req.body.password)
    });

    // console.log(createdUser);


    const payment = await sslCommarze({
        name: createdUser.name,
        email: createdUser.email,
    });





    return {
        user: createdUser,
        payment: {
            status: payment.status,
            GatewayPageURL: payment.GatewayPageURL,

        }
    }
}

export const userServices = {
    createUser,
}