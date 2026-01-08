import express from "express";
import { upload } from "../middlewares/upload.js";
import {
  createProduct,
  getProducts,
} from "../controllers/product.controller.js";
import { auth, isAdmin } from "../authentication/auth.middleware.js";

const router = express.Router();

/**
 * @route   GET /products
 * @desc    Get all products (with optional search)
 * @access  Public
 */
router.get("/", getProducts);

/**
 * @route   POST /products
 * @desc    Create new product
 * @access  Private (Admin)
 */
router.post(
  "/",
  auth,
  isAdmin,
  upload.single("image"),
  createProduct
);

export default router;
