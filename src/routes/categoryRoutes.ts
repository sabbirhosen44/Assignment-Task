import { Router } from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/CategoryController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../validators/categoryValidator.js";

const router = Router();

router.post("/", validateRequest(createCategorySchema), createCategory);
router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.put("/:id", validateRequest(updateCategorySchema), updateCategory);
router.delete("/:id", deleteCategory);

export default router;
