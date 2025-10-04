import express from "express";
import connectDB from "./config/db.js";
import appRoutes from "./app.js";
import cors from 'cors'
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.NODE_ENV}` });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();
app.use(cors())

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use("/api", appRoutes);

app.use(express.static(path.join(__dirname, "SmartBite")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "SmartBite/index.html"));
});
app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, "SmartBite/index.html"));
});

const PORT = process.env.PORT || 2589;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

