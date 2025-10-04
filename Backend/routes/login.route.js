import express from "express";
import { adminLogin, adminLogout, adminRegister , updateAdminPassword} from "../controller/login.controller.js";

const router = express.Router();

// Admin routes
router.post("/login", adminLogin);
router.post("/register", adminRegister);
router.post("/logout", adminLogout);
router.put("/update-password", updateAdminPassword);
export default router;
