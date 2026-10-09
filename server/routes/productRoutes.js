import express from "express";

import {
  addProduct,
  getProducts,
  getMyProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Farmer's products
// Keep this BEFORE /:id
router.get(
  "/farmer/my-products",
  protect,
  authorizeRoles("farmer"),
  getMyProducts
);

// Public routes
router.get("/", getProducts);

router.get("/:id", getProductById);

// Farmer routes
router.post(
  "/",
  protect,
  authorizeRoles("farmer"),
  addProduct
);

router.put(
  "/:id",
  protect,
  authorizeRoles("farmer"),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("farmer"),
  deleteProduct
);

export default router;