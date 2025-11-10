

import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server;

const bootstrap = () => {
    mongoose.connect(envVars.DB_URI);
    console.log("db connected");

    server = app.listen(envVars.PORT, () => {
        console.log(`Example app listening on port ${envVars.PORT}`)
    })
}

bootstrap();