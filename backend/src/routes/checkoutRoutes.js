import express from "express";
import * as checkoutController from "../controllers/checkoutController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, checkoutController.checkout);

export default router;
