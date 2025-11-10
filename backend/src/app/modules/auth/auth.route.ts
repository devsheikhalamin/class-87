import { Router } from "express";
import { authController } from "./auth.controller.js";


const router = Router();

router.post('/login', authController.login);
router.get('/me', authController.me);
router.post('/logout', authController.logout);
router.post('/send-otp', authController.sendOtp);
router.post('/verify-otp', authController.verifyOtp);
router.post('/update-password', authController.updatePassword);

export const authRoute = router;