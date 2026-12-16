import * as rentalService from "../services/rentalService.js";

export const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await rentalService.getUserOrders(req.user._id, page, limit);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve orders",
      error: error.message,
    });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await rentalService.getOrderById(orderId, req.user._id);

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Get order error:", error);
    res.status(404).json({
      success: false,
      message: error.message || "Order not found",
    });
  }
};

export default {
  getOrders,
  getOrderById,
};
