import express from "express";
const router = express.Router();
import * as authCtrl from "../controller/auth.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

// User profile routes
router.post("/completeProfile", authenticateToken, authCtrl.completeUserProfile);
router.get("/profile", authenticateToken, authCtrl.getUserProfile);
router.put("/updateProfile", authenticateToken, authCtrl.updateUserProfile);
router.delete("/deleteProfile", authenticateToken, authCtrl.deleteUserProfile);

// Admin routes (no auth for now, add admin middleware later)
router.get("/users", authCtrl.getAllUsers);
router.get("/users/:id", authCtrl.getUserById);
router.delete("/users/:id", authCtrl.deleteUserById);

export default router;
