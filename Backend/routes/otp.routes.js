import express from "express";
const router = express.Router();
import * as otpCtrl from "../controller/otp.controller.js";

router.post("/send", otpCtrl.sendOtpToMobile);
router.post("/verify", otpCtrl.verifyOtpAndGetToken);

export default router;
