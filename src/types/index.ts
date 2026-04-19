import type mongoose from "mongoose";
import type { Document } from "mongoose";

export type ProductStatus = "Stock Out" | "In Stock";

export interface ICategory extends Document {
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  discount: number;
  image: string;
  status: ProductStatus;
  productCode: string;
  categoryId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
