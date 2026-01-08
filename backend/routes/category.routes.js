import express from "express";
import { addCategory, getCategories } from "../controllers/category.controller.js";
import { auth, isAdmin } from "../authentication/auth.middleware.js";

const router = express.Router();

router.post("/", auth, isAdmin, addCategory);
router.get("/", getCategories);

export default router;
