import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        quantity: { type: String, required: true, trim: true },
    },
    { _id: false }
);

const nutrientsSchema = new mongoose.Schema(
    {
        calories: { type: Number, required: true },
        proteins: { type: Number, required: true },
        fats: { type: Number, required: true },
        carbohydrates: { type: Number, required: true },
    },
    { _id: false }
);

const foodSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        image: { type: String, default: "" }, // stored relative path (e.g., /uploads/filename.jpg)
        time: { type: String, required: true },
        calories: { type: Number, required: true },
        difficulty: { type: String, required: true },
        filters: { type: [String], default: [] },
        ingredients: { type: [ingredientSchema], default: [] },
        recipeSteps: { type: [String], default: [] },
        nutrients: { type: nutrientsSchema, required: true },
    },
    { timestamps: true }
);

const Food = mongoose.model("Food", foodSchema);
export default Food;


