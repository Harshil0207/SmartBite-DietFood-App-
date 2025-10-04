import fs from "fs";
import path from "path";
import Food from "../model/food.model.js";

function parseMaybeJson(value) {
    if (value === undefined || value === null || value === "") return undefined;
    if (typeof value !== "string") return value;
    try {
        return JSON.parse(value);
    } catch {
        return value;
    }
}

function normalizeImagePath(filePath, req) {
    if (!filePath) return "";
    // Always map to uploads/products/<filename>
    const filename = path.basename(String(filePath));
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    return `/uploads/products/${filename}`;
}

// Ensure a provided image string is a full URL; otherwise convert to full URL
function ensureFullImageUrl(imageValue, req) {
    if (!imageValue) return "";
    const value = String(imageValue).replace(/\\/g, "/");
    if (value.startsWith("http://") || value.startsWith("https://")) return value;
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    if (value.startsWith("/")) return `${baseUrl}${value}`;
    // Treat as uploaded file name inside uploads/products
    return `/uploads/products/${path.basename(value)}`;
}

export async function createFood(req, res) {
    try {
        const {
            title,
            time,
            calories,
            difficulty,
            filters,
            ingredients,
            recipeSteps,
            nutrients,
        } = req.body;

        if (!title || !time || !difficulty) {
            return res.status(400).json({ message: "Missing required fields: title, time, difficulty" });
        }

        // Decide image URL: prefer uploaded file if present, else use provided string
        const imageUrl = req.file
            ? normalizeImagePath(req.file.path, req)
            : ensureFullImageUrl(req.body?.image, req);

        const data = {
            title: String(title),
            time: String(time),
            difficulty: String(difficulty),
            calories: calories !== undefined ? Number(calories) : undefined,
            filters: parseMaybeJson(filters) || [],
            ingredients: parseMaybeJson(ingredients) || [],
            recipeSteps: parseMaybeJson(recipeSteps) || [],
            nutrients: parseMaybeJson(nutrients),
            image: imageUrl || "",
        };

        // Remove any conflicting id fields to prevent MongoDB duplicate key errors
        delete data.id;
        delete data._id;

        if (!data.nutrients) {
            return res.status(400).json({ message: "Missing required field: nutrients" });
        }

        const created = await Food.create(data);
        // Normalize image URL in response as well
        const response = created.toObject();
        response.image = ensureFullImageUrl(response.image, req);
        return res.status(201).json(response);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to create food" });
    }
}

export async function getAllFood(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const [items, totalCount] = await Promise.all([
            Food.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
            Food.countDocuments({})
        ]);

        const withFullUrls = items.map(doc => {
            const obj = doc.toObject();
            obj.image = ensureFullImageUrl(obj.image, req);
            return obj;
        });

        const totalPages = Math.ceil(totalCount / limit);

        return res.json({
            data: withFullUrls,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems: totalCount,
                itemsPerPage: limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to fetch food" });
    }
}

export async function getFoodById(req, res) {
    try {
        const { id } = req.params;
        const item = await Food.findById(id);
        if (!item) return res.status(404).json({ message: "Food not found" });
        const obj = item.toObject();
        obj.image = ensureFullImageUrl(obj.image, req);
        return res.json(obj);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to fetch food" });
    }
}

export async function updateFood(req, res) {
    try {
        const { id } = req.params;
        const existing = await Food.findById(id);
        if (!existing) return res.status(404).json({ message: "Food not found" });

        const updates = {};
        if (req.body.title !== undefined) updates.title = String(req.body.title);
        if (req.body.time !== undefined) updates.time = String(req.body.time);
        if (req.body.difficulty !== undefined) updates.difficulty = String(req.body.difficulty);
        if (req.body.calories !== undefined) updates.calories = Number(req.body.calories);

        if (req.body.filters !== undefined) updates.filters = parseMaybeJson(req.body.filters) || [];
        if (req.body.ingredients !== undefined) updates.ingredients = parseMaybeJson(req.body.ingredients) || [];
        if (req.body.recipeSteps !== undefined) updates.recipeSteps = parseMaybeJson(req.body.recipeSteps) || [];
        if (req.body.nutrients !== undefined) updates.nutrients = parseMaybeJson(req.body.nutrients);

        if (req.file) {
            const newPath = normalizeImagePath(req.file.path, req);
            if (existing.image) {
                // Extract filename from existing image URL for file deletion
                const existingFilename = existing.image.split('/').pop();
                const absolute = path.resolve("uploads", "products", existingFilename);
                if (fs.existsSync(absolute)) {
                    try { fs.unlinkSync(absolute); } catch { }
                }
            }
            updates.image = newPath;
        } else if (req.body.image !== undefined) {
            // If image string provided in body, normalize to full URL
            updates.image = ensureFullImageUrl(req.body.image, req);
        }

        const updated = await Food.findByIdAndUpdate(id, { $set: updates }, { new: true });
        const obj = updated.toObject();
        obj.image = ensureFullImageUrl(obj.image, req);
        return res.json(obj);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to update food" });
    }
}

export async function deleteFood(req, res) {
    try {
        const { id } = req.params;
        const existing = await Food.findById(id);
        if (!existing) return res.status(404).json({ message: "Food not found" });

        if (existing.image) {
            // Extract filename from image URL for file deletion
            const filename = existing.image.split('/').pop();
            const absolute = path.resolve("uploads", "products", filename);
            if (fs.existsSync(absolute)) {
                try { fs.unlinkSync(absolute); } catch { }
            }
        }

        await Food.findByIdAndDelete(id);
        return res.json({ message: "Food deleted" });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to delete food" });
    }
}

