import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Upload,
  X,
  Plus,
  Minus,
  Clock,
  Flame,
  Tag,
  FileText,
  BarChart3,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useCreateRecipe from "../hooks/useCreateRecipe";
import toast from "react-hot-toast";

function AddRecipe() {
  const navigate = useNavigate();
  const { submit, loading, error, success } = useCreateRecipe();

  const [formData, setFormData] = useState({
    title: "",
    image: "",
    time: "",
    calories: "",
    difficulty: "Easy",
    filters: [],
    ingredients: [{ name: "", quantity: "" }],
    recipeSteps: [""],
    nutrients: {
      calories: "",
      proteins: "",
      fats: "",
      carbohydrates: "",
    },
  });

  const [selectedImageFile, setSelectedImageFile] = useState(null);

  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const difficultyOptions = ["Easy", "Medium", "Hard"];
  const filterOptions = ["Lunch", "Dinner", "Snack", "Low Fat"];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setFormData((prev) => ({ ...prev, image: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setFormData((prev) => ({ ...prev, image: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.image.trim()) newErrors.image = "Image is required";
    if (!formData.time.trim()) newErrors.time = "Time is required";
    if (!formData.calories || formData.calories <= 0)
      newErrors.calories = "Calories must be greater than 0";

    formData.ingredients.forEach((ingredient, index) => {
      if (!ingredient.name.trim()) {
        newErrors[`ingredient_${index}_name`] = "Ingredient name is required";
      }
      if (!ingredient.quantity.trim()) {
        newErrors[`ingredient_${index}_quantity`] =
          "Ingredient quantity is required";
      }
    });

    formData.recipeSteps.forEach((step, index) => {
      if (!step.trim()) {
        newErrors[`step_${index}`] = "Recipe step is required";
      }
    });

    Object.entries(formData.nutrients).forEach(([key, value]) => {
      if (!value || value <= 0) {
        newErrors[`nutrients_${key}`] = `${
          key.charAt(0).toUpperCase() + key.slice(1)
        } must be greater than 0`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill in all required fields correctly");
      return;
    }

    try {
      await submit({
        values: formData,
        images: selectedImageFile ? [selectedImageFile] : [],
      });
      toast.success("Recipe added successfully!");
      navigate("/inventory");
    } catch (error) {
      console.error("Error adding recipe:", error);
      toast.error("Error adding recipe. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-steal-900 py-12 px-2 relative overflow-x-hidden">
      {/* Premium Glassmorphism Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 -left-20 h-[32rem] w-[32rem] rounded-full bg-sky-200/40 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[60rem] w-[60rem] rounded-full bg-white/10 blur-[180px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent mb-3 drop-shadow-lg tracking-tight">
            Add New Recipe
          </h1>
          <p className="text-slate-600 text-xl font-medium tracking-wide">
            Craft a{" "}
            <span className="text-emerald-500 font-semibold">delicious</span>{" "}
            and <span className="text-sky-500 font-semibold">nutritious</span>{" "}
            recipe
          </p>
        </motion.div>

        {/* Error Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 p-4 bg-gradient-to-r from-red-100 to-red-50 border border-red-200 rounded-2xl shadow-lg"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <p className="text-red-700 font-semibold">Error: {error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Main Flex Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row gap-10 bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-slate-200/60 shadow-2xl p-10 relative overflow-hidden"
          >
            {/* Left: Image Upload */}
            <div className="flex-1 flex flex-col items-center justify-start">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-4 bg-gradient-to-r from-black to-gray-500 rounded-2xl shadow-lg">
                  <Camera className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                  Recipe Image
                </h2>
              </div>
              <div className="flex justify-center w-full">
                <div
                  className={`relative w-72 h-72 rounded-3xl border-2 border-dashed transition-all duration-300 bg-gradient-to-br from-white/80 to-slate-100/80 shadow-inner ${
                    dragActive
                      ? "border-emerald-400 bg-emerald-50/60"
                      : "border-slate-300 hover:border-emerald-400 hover:bg-slate-50/60"
                  } ${errors.image ? "border-red-400 bg-red-50/80" : ""}`}
                  onDrop={handleImageDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                >
                  {imagePreview ? (
                    <div className="relative w-full h-full rounded-3xl overflow-hidden group">
                      <img
                        src={imagePreview}
                        alt="Recipe preview"
                        className="w-full h-full object-cover transition-all duration-300 group-hover:blur-[2px] group-hover:brightness-90"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview("");
                          setFormData((prev) => ({ ...prev, image: "" }));
                          setSelectedImageFile(null);
                        }}
                        className="absolute top-3 right-3 p-2 bg-red-500/90 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500">
                      <Upload className="w-14 h-14 mb-4 text-emerald-400" />
                      <p className="text-xl font-semibold mb-2">
                        Upload Recipe Image
                      </p>
                      <p className="text-base text-center">
                        Drag & drop or click to browse
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>
              {errors.image && (
                <p className="text-red-500 text-base mt-3 text-center font-medium">
                  {errors.image}
                </p>
              )}
            </div>

            {/* Right: All Details */}
            <div className="flex-[2] flex flex-col gap-8">
              {/* Basic Information */}
              <div className="bg-gradient-to-br from-white/90 to-slate-100/80 rounded-2xl border border-slate-200/60 shadow-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-r from-black to-gray-500 rounded-xl shadow">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                    Basic Information
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-base font-semibold text-slate-700 mb-2">
                      Recipe Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                        errors.title
                          ? "border-red-400 bg-red-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                      placeholder="Enter recipe title"
                    />
                    {errors.title && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.title}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-slate-700 mb-2">
                      Cooking Time
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={formData.time}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            time: e.target.value,
                          }))
                        }
                        className={`w-full pl-10 pr-3 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                          errors.time
                            ? "border-red-400 bg-red-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        placeholder="e.g., 30 minutes"
                      />
                    </div>
                    {errors.time && (
                      <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-slate-700 mb-2">
                      Calories
                    </label>
                    <div className="relative">
                      <Flame className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="number"
                        value={formData.calories}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            calories: e.target.value,
                          }))
                        }
                        className={`w-full pl-10 pr-3 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                          errors.calories
                            ? "border-red-400 bg-red-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        placeholder="Enter calories"
                      />
                    </div>
                    {errors.calories && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.calories}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-base font-semibold text-slate-700 mb-2">
                      Difficulty Level
                    </label>
                    <select
                      value={formData.difficulty}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          difficulty: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all hover:border-slate-300 text-base font-medium bg-white"
                    >
                      {difficultyOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {/* Filters */}
                <div className="mt-6">
                  <label className="block text-base font-semibold text-slate-700 mb-2">
                    <Tag className="h-5 w-5 inline mr-2 text-emerald-400" />
                    Recipe Filters
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {filterOptions.map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            filters: prev.filters.includes(filter)
                              ? prev.filters.filter((f) => f !== filter)
                              : [...prev.filters, filter],
                          }));
                        }}
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm border ${
                          formData.filters.includes(filter)
                            ? "bg-gradient-to-r from-black to-gray-500 text-white border-emerald-400 shadow-lg"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200"
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div className="bg-gradient-to-br from-white/90 to-slate-100/80 rounded-2xl border border-slate-200/60 shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-r from-black to-gray-500 rounded-xl shadow">
                      <BarChart3 className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                      Ingredients
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        ingredients: [
                          ...prev.ingredients,
                          { name: "", quantity: "" },
                        ],
                      }));
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-green-600 transition-colors flex items-center gap-2 shadow font-semibold text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Ingredient
                  </button>
                </div>
                <div className="space-y-4">
                  {formData.ingredients.map((ingredient, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-gradient-to-br from-slate-50/80 to-white/80 rounded-xl p-4 shadow-inner"
                    >
                      <div>
                        <label className="block text-base font-semibold text-slate-700 mb-1">
                          Ingredient {index + 1}
                        </label>
                        <input
                          type="text"
                          value={ingredient.name}
                          onChange={(e) => {
                            const newIngredients = [...formData.ingredients];
                            newIngredients[index] = {
                              ...newIngredients[index],
                              name: e.target.value,
                            };
                            setFormData((prev) => ({
                              ...prev,
                              ingredients: newIngredients,
                            }));
                          }}
                          className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                            errors[`ingredient_${index}_name`]
                              ? "border-red-400 bg-red-50"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                          placeholder="Enter ingredient name"
                        />
                        {errors[`ingredient_${index}_name`] && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors[`ingredient_${index}_name`]}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-700 mb-1">
                          Quantity
                        </label>
                        <input
                          type="text"
                          value={ingredient.quantity}
                          onChange={(e) => {
                            const newIngredients = [...formData.ingredients];
                            newIngredients[index] = {
                              ...newIngredients[index],
                              quantity: e.target.value,
                            };
                            setFormData((prev) => ({
                              ...prev,
                              ingredients: newIngredients,
                            }));
                          }}
                          className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                            errors[`ingredient_${index}_quantity`]
                              ? "border-red-400 bg-red-50"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                          placeholder="e.g., 2 cups, 1 tbsp"
                        />
                        {errors[`ingredient_${index}_quantity`] && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors[`ingredient_${index}_quantity`]}
                          </p>
                        )}
                      </div>
                      {formData.ingredients.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const newIngredients = formData.ingredients.filter(
                              (_, i) => i !== index
                            );
                            setFormData((prev) => ({
                              ...prev,
                              ingredients: newIngredients,
                            }));
                          }}
                          className="px-4 py-3 bg-red-700/95 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow font-semibold"
                        >
                          <Minus className="w-4 h-4" />
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recipe Steps */}
              <div className="bg-gradient-to-br from-white/90 to-slate-100/80 rounded-2xl border border-slate-200/60 shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-r from-black to-gray-500 rounded-xl shadow">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                      Recipe Steps
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        recipeSteps: [...prev.recipeSteps, ""],
                      }));
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-colors flex items-center gap-2 shadow font-semibold text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Step
                  </button>
                </div>
                <div className="space-y-4">
                  {formData.recipeSteps.map((step, index) => (
                    <div
                      key={index}
                      className="space-y-1 bg-gradient-to-br from-slate-50/80 to-white/80 rounded-xl p-4 shadow-inner"
                    >
                      <label className="block text-base font-semibold text-slate-700">
                        Step {index + 1}
                      </label>
                      <div className="flex gap-3">
                        <textarea
                          placeholder="Describe this step..."
                          value={step}
                          onChange={(e) => {
                            const newSteps = [...formData.recipeSteps];
                            newSteps[index] = e.target.value;
                            setFormData((prev) => ({
                              ...prev,
                              recipeSteps: newSteps,
                            }));
                          }}
                          className={`flex-1 p-4 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none text-base font-medium ${
                            errors[`step_${index}`]
                              ? "border-red-400 bg-red-50"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                          rows={2}
                        />
                        {formData.recipeSteps.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const newSteps = formData.recipeSteps.filter(
                                (_, i) => i !== index
                              );
                              setFormData((prev) => ({
                                ...prev,
                                recipeSteps: newSteps,
                              }));
                            }}
                            className="p-2 m-6 bg-red-700/95 text-white rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center shadow font-semibold"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      {errors[`step_${index}`] && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors[`step_${index}`]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Nutritional Information */}
              <div className="bg-gradient-to-br from-white/90 to-slate-100/80 rounded-2xl border border-slate-200/60 shadow-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-r from-black to-gray-500 rounded-xl shadow">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                    Nutritional Information
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.entries(formData.nutrients).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-base font-semibold text-slate-700 mb-1">
                        {key.charAt(0).toUpperCase() + key.slice(1)} (g)
                      </label>
                      <input
                        type="number"
                        value={value}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            nutrients: {
                              ...prev.nutrients,
                              [key]: e.target.value,
                            },
                          }));
                        }}
                        className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-base font-medium ${
                          errors[`nutrients_${key}`]
                            ? "border-red-400 bg-red-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        placeholder={`Enter ${key}`}
                      />
                      {errors[`nutrients_${key}`] && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors[`nutrients_${key}`]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center pt-8"
          >
            <button
              type="submit"
              disabled={loading}
              className="px-10 py-4 text-2xl font-bold bg-gradient-to-r from-blue-800 via-blue-500 to-blue-700 text-white rounded-[2.5rem] shadow-2xl hover:shadow-[0_8px_32px_0_rgba(16,185,129,0.25)] transform hover:scale-105 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-4 tracking-wide"
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating Recipe...
                </>
              ) : (
                <>
                  <CheckCircle className="w-6 h-6" />
                  Create Recipe
                </>
              )}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}

export default AddRecipe;
