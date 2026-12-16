import express from "express";
import * as cartController from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateRequest.js";
import {
  addToCartSchema,
  updateCartItemSchema,
  removeCartItemSchema,
  mergeCartSchema,
} from "../validators/cartValidators.js";

const router = express.Router();

// All cart routes require authentication
router.use(protect);

router.get("/", cartController.getCart);
router.post("/items", validate(addToCartSchema), cartController.addToCart);
router.patch("/items/:itemIndex", validate(updateCartItemSchema), cartController.updateCartItem);
router.delete("/items/:itemIndex", validate(removeCartItemSchema), cartController.removeCartItem);
router.post("/merge", validate(mergeCartSchema), cartController.mergeCart);
router.delete("/", cartController.clearCart);

export default router;
