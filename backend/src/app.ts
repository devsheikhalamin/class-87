
import express, { Application } from "express";
import router from "./app/router";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import cors from "cors";
import cookieParser from "cookie-parser"

const app: Application = express()

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.use('/api/v1', router)


app.use(globalErrorHandler);


export default app;