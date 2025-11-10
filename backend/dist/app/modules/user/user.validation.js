"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserValidation = void 0;
const zod_1 = require("zod");
exports.createUserValidation = zod_1.z.object({
    name: zod_1.z
        .string()
        .min(4, { message: "Name must be at least 4 characters long." }),
    email: zod_1.z
        .string()
        .email({ message: "Please provide a valid email address." }),
    password: zod_1.z
        .string()
        .min(4, { message: "Password must be at least 4 characters long." }),
    avatar: zod_1.z.string().url({ message: "Avatar must be a valid URL." }).optional(),
    isVerified: zod_1.z.boolean().default(false),
    isPremium: zod_1.z.boolean().default(false),
});
//# sourceMappingURL=user.validation.js.map