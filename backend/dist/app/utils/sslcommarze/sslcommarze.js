"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sslCommarze = void 0;
const axios_1 = __importDefault(require("axios"));
const env_1 = require("../../config/env");
const sslCommarze = async (cus_data) => {
    const paymentInit = {
        store_id: "advan68fdc0dc282f8",
        store_passwd: "advan68fdc0dc282f8@ssl",
        total_amount: 100,
        currency: "BDT",
        tran_id: "REF123",
        success_url: `${env_1.envVars.PAYMENT.PAYMENT_BACKEND_SACSSFULLY_URL}/?email=${cus_data.email}`,
        fail_url: env_1.envVars.PAYMENT.PAYMENT_BACKEND_FAIL_URL,
        cancel_url: env_1.envVars.PAYMENT.PAYMENT_BACKEND_CANCEL_URL,
        cus_name: cus_data.name,
        cus_email: cus_data.email,
        cus_add1: "Dhaka",
        cus_add2: "Dhaka",
        cus_city: "Dhaka",
        cus_state: "Dhaka",
        cus_postcode: "1000",
        cus_country: "Bangladesh",
        cus_phone: "01711111111",
        cus_fax: "01711111111",
        ship_name: "Customer Name",
        ship_add1: "Dhaka",
        ship_add2: "Dhaka",
        ship_city: "Dhaka",
        ship_state: "Dhaka",
        ship_postcode: "1000",
        ship_country: "Bangladesh",
        // multi_card_name: "mastercard,visacard,amexcard",
        value_a: "ref001_A",
        value_b: "ref002_B",
        value_c: "ref003_C",
        value_d: "ref004_D"
    };
    try {
        const res = await (0, axios_1.default)({
            method: "POST",
            url: "https://sandbox.sslcommerz.com/gwprocess/v3/api.php",
            data: paymentInit,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            }
        });
        return res.data;
    }
    catch (error) {
        console.log(error);
    }
};
exports.sslCommarze = sslCommarze;
//# sourceMappingURL=sslcommarze.js.map