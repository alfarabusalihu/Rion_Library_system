import * as rentalService from "../services/rentalService.js";
import * as emailService from "../services/emailService.js";
import User from "../models/User.js";

export const checkout = async (req, res) => {
  try {
    // Process checkout and create order
    const order = await rentalService.processCheckout(req.user._id);

    // Get user details for email
    const user = await User.findById(req.user._id);

    // Send confirmation email (async, don't wait)
    // Only send if SMTP credentials are configured
    if (process.env.SMTP_USER && process.env.SMTP_USER !== 'your-email@gmail.com') {
      emailService.sendRentalConfirmation(order, user).catch((err) => {
        console.error("Email sending failed:", err);
      });
    } else {
      console.log("📧 Email disabled: Update SMTP credentials in backend/.env to enable email functionality");
      console.log("   See EMAIL_SETUP_GUIDE.md for instructions");
    }

    res.status(201).json({
      success: true,
      message: "Checkout successful",
      order: {
        _id: order._id,
        rentalDate: order.rentalDate,
        dueDate: order.dueDate,
        totalAmount: order.totalAmount,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        items: order.items,
      },
    });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(400).json({
      success: false,
      message: error.message || "Checkout failed",
    });
  }
};

export default { checkout };
