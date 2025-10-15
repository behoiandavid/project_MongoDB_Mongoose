import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import itemsRoutes from "./routes/items.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/items", itemsRoutes);

connectDB();

app.get("/", (req, res) => res.send("Сервер работает через Mongoose ✅"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));