import express from "express";
const router = express.Router();
import * as userPreferencesCtrl from "../controller/userPreferences.controller.js";
import { authenticateTokenWithUser } from "../middlewares/auth.middleware.js";

// Save user preferences
router.post("/save", authenticateTokenWithUser, userPreferencesCtrl.saveUserPreferences);

// Get user preferences
router.get("/", authenticateTokenWithUser, userPreferencesCtrl.getUserPreferences);

// Update user preferences
router.put("/update", authenticateTokenWithUser, userPreferencesCtrl.updateUserPreferences);

// Delete user preferences
router.delete("/delete", authenticateTokenWithUser, userPreferencesCtrl.deleteUserPreferences);

export default router;
