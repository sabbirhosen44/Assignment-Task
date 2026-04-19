import mongoose, { Schema } from "mongoose";
import type { IProduct } from "../types/index.js";

const ProductSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price must be greater than or equal to 0"],
    },
    discount: {
      type: Number,
      required: [true, "Discount is required"],
      min: [0, "Discount must be between 0 and 100"],
      max: [100, "Discount must be between 0 and 100"],
      default: 0,
    },
    image: {
      type: String,
      required: [true, "Product image URL is required"],
    },
    status: {
      type: String,
      enum: {
        values: ["Stock Out", "In Stock"],
        message: 'Status must be either "Stock Out" or "In Stock"',
      },
      required: [true, "Product status is required"],
    },
    productCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
  },
  { timestamps: true },
);

export default mongoose.model<IProduct>("Product", ProductSchema);
