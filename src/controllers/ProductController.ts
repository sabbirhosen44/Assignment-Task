import type { Request, Response } from "express";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import { generateProductCode } from "../utils/productCodeGenerator.js";
import asyncHandler from "../utils/asyncHandler.js";
import type { ValidatedRequest } from "../middleware/validateRequest.js";

export const createProduct = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const validatedData = req.validatedData;

    const categoryExists = await Category.findById(validatedData.categoryId);
    if (!categoryExists) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    const productCode = await generateProductCode(validatedData.name);

    const productCodeExists = await Product.findOne({ productCode });
    if (productCodeExists) {
      res.status(409).json({ message: "Product code already exists" });
      return;
    }

    const product = await Product.create({
      ...validatedData,
      productCode,
    });

    res
      .status(201)
      .json({ data: product, message: "Product created successfully" });
  },
);

export const getProducts = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const { categoryId, search, page, limit } = req.query;

    const pageNum = page ? parseInt(page as string) : 1;
    const limitNum = limit ? parseInt(limit as string) : 10;
    const skip = (pageNum - 1) * limitNum;

    const query: any = {};
    if (categoryId) {
      query.categoryId = categoryId;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query)
      .skip(skip)
      .limit(limitNum)
      .exec();

    const productsWithPrice = products.map((product: any) => {
      const originalPrice = product.price;
      const finalPrice =
        originalPrice - (originalPrice * product.discount) / 100;
      return {
        ...product.toObject(),
        originalPrice,
        finalPrice: parseFloat(finalPrice.toFixed(2)),
      };
    });

    const total = await Product.countDocuments(query);

    const result = {
      products: productsWithPrice,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };

    res
      .status(200)
      .json({ data: result, message: "Products retrieved successfully" });
  },
);

export const getProductById = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    const originalPrice = product.price;
    const finalPrice = originalPrice - (originalPrice * product.discount) / 100;
    const productWithPrice = {
      ...product.toObject(),
      originalPrice,
      finalPrice: parseFloat(finalPrice.toFixed(2)),
    };

    res.status(200).json({
      data: productWithPrice,
      message: "Product retrieved successfully",
    });
  },
);

export const updateProduct = asyncHandler(
  async (req: ValidatedRequest, res: Response): Promise<void> => {
    const validatedData = req.validatedData;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      validatedData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    const originalPrice = product.price;
    const finalPrice = originalPrice - (originalPrice * product.discount) / 100;
    const productWithPrice = {
      ...product.toObject(),
      originalPrice,
      finalPrice: parseFloat(finalPrice.toFixed(2)),
    };

    res.status(200).json({
      data: productWithPrice,
      message: "Product updated successfully",
    });
  },
);

export const deleteProduct = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.status(200).json({ message: "Product deleted successfully" });
  },
);
