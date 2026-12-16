import express from "express";
import * as cartController from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All cart routes require authentication
router.use(protect);

router.get("/", cartController.getCart);
router.post("/items", cartController.addToCart);
router.patch("/items/:itemIndex", cartController.updateCartItem);
router.delete("/items/:itemIndex", cartController.removeCartItem);
router.post("/merge", cartController.mergeCart);
router.delete("/", cartController.clearCart);

export default router;
