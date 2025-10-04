import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
    createFood,
    getAllFood,
    getFoodById,
    updateFood,
    deleteFood,
} from "../controller/food.controller.js";

const router = express.Router();

// ensure uploads/products directory exists
const uploadsRoot = path.resolve("uploads");
const productsDir = path.resolve(uploadsRoot, "products");
if (!fs.existsSync(productsDir)) fs.mkdirSync(productsDir, { recursive: true });

// configure disk storage to uploads/products with desired naming
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, productsDir),
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const original = (file.originalname || "image")
            .replace(/[^a-zA-Z0-9_.-]+/g, "_")
            .replace(/_+/g, "_")
            .replace(/^_+|_+$/g, "");
        const ext = path.extname(original);
        const base = ext ? original.slice(0, -ext.length) : original;
        cb(null, `${timestamp}-${base}${ext}`);
    },
});

const upload = multer({ storage });

// Routes
router.post("/food", upload.single("image"), createFood);
router.get("/food", getAllFood);
router.get("/food/:id", getFoodById);
router.put("/food/:id", upload.single("image"), updateFood);
router.delete("/food/:id", deleteFood);

export default router;


