import express from "express";
import { auth } from "../authentication/auth.middleware.js";
import { addToCart, getCart } from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", auth, getCart);
router.post("/", auth, addToCart);

export default router;
