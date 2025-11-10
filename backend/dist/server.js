"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
const env_1 = require("./app/config/env");
let server;
const bootstrap = () => {
    mongoose_1.default.connect(env_1.envVars.DB_URI);
    console.log("db connected");
    server = app_1.default.listen(env_1.envVars.PORT, () => {
        console.log(`Example app listening on port ${env_1.envVars.PORT}`);
    });
};
bootstrap();
//# sourceMappingURL=server.js.map