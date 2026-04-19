import type { Response } from "express";
import Category from "../models/Category.js";
import asyncHandler from "../utils/asyncHandler.js";
import type { ValidatedRequest } from "../middleware/validateRequest.js";

export const createCategory = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const validatedData = req.validatedData;

    const category = await Category.create(validatedData);

    res
      .status(201)
      .json({ data: category, message: "Category created successfully" });
  },
);

export const getAllCategories = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const categories = await Category.find();
    res
      .status(200)
      .json({ data: categories, message: "Categories retrieved successfully" });
  },
);

export const getCategoryById = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const category = await Category.findById(req.params.id);

    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    res
      .status(200)
      .json({ data: category, message: "Category retrieved successfully" });
  },
);

export const updateCategory = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const validatedData = req.validatedData;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      validatedData,
      { new: true, runValidators: true },
    );

    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    res
      .status(200)
      .json({ data: category, message: "Category updated successfully" });
  },
);

export const deleteCategory = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Category deleted successfully" });
  },
);
