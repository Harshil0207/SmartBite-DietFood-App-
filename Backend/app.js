import express from "express";
import otpRoutes from "./routes/otp.routes.js";
import authRoutes from "./routes/auth.routes.js";
import loginRoutes from "./routes/login.route.js";
import userPreferencesRoutes from "./routes/userPreferences.routes.js";
// import foodRecipeRoutes from "./routes/foodRecipe.routes.js";
import foodRoutes from "./routes/food.routes.js";

const app = express.Router();

app.use("/otp", otpRoutes);
app.use("/auth", authRoutes);
app.use("/preferences", userPreferencesRoutes);
// app.use("/recipes", foodRecipeRoutes);
app.use("/admin", loginRoutes);
app.use("/food", foodRoutes);
export default app;

// 43.251.72.119:2589