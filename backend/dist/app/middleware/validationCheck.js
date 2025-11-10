"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationCheck = void 0;
const ValidationCheck = (schema) => {
    return async (req, res, next) => {
        try {
            req.body = await schema.parseAsync(req.body);
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.ValidationCheck = ValidationCheck;
//# sourceMappingURL=validationCheck.js.map