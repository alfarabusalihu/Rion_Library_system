import express from "express";
import * as orderController from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All order routes require authentication
router.use(protect);

router.get("/", orderController.getOrders);
router.get("/:orderId", orderController.getOrderById);

export default router;
