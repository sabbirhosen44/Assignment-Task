import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/ProductController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  createProductSchema,
  updateProductSchema,
} from "../validators/productValidator.js";

const router = Router();

router.post("/", validateRequest(createProductSchema), createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", validateRequest(updateProductSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
