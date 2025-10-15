import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Поле 'name' обязательно"],
            trim: true,
            index: true,
        },
        price: {
            type: Number,
            required: [true, "Поле 'price' обязательно"],
            min: [0, "Цена не может быть отрицательной"],
        },
        category: {
            type: String,
            enum: ["food", "electronics", "clothes", "other"],
            default: "other",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Item", itemSchema);