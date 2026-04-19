import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/dbConnect.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/product_db";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/categories", categoryRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is working" });
});

// app.use(notFoundHandler);
// app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    await connectDB(MONGODB_URI);

    app.listen(PORT, () => {
      console.log(` Server is running on http://localhost:${PORT}`);
      console.log(`MongoDB connected to: ${MONGODB_URI}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;
