import { User } from "../user/user.model";

const successfully = async (email: string) => {

    const updateUser = await User.updateOne({
        email,
    }, {
        isPremium: true
    });

    // console.log(createdUser);

    return {
        status: "Sacssfully",
        message: "Payment successfully added",
    }
}

export const PaymentService = {
    successfully
}