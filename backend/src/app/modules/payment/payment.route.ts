import { Router } from "express";
import { PaymentController } from "./payment.controller";

const router = Router();


router.post('/successfully', PaymentController.successfully)

export const PaymentRoute = router;






