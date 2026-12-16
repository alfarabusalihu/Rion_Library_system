import { sendEmail } from "../config/mail.js";
import { generateRentalReceipt } from "./pdfService.js";

export const sendRentalConfirmation = async (order, user) => {
  try {
    // Generate PDF receipt
    const pdfBuffer = await generateRentalReceipt(order, user);

    const subject = `Rental Confirmation - Order #${order._id}`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Rental Confirmation</h2>
        <p>Dear ${user.name},</p>
        <p>Thank you for your rental! Your order has been confirmed.</p>
        
        <div style="background-color: #f5f5f5; padding: 15px; margin: 20px 0; border-radius: 5px;">
          <h3 style="margin-top: 0;">Order Details</h3>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>Rental Date:</strong> ${new Date(order.rentalDate).toLocaleDateString()}</p>
          <p><strong>Due Date:</strong> ${new Date(order.dueDate).toLocaleDateString()}</p>
          <p><strong>Total Amount:</strong> $${order.totalAmount.toFixed(2)}</p>
        </div>

        <h3>Rented Books:</h3>
        <ul>
          ${order.items
            .map(
              (item) =>
                `<li>${item.bookTitle} - ${item.format} (Qty: ${item.quantity}) - $${item.subtotal.toFixed(2)}</li>`
            )
            .join("")}
        </ul>

        <p style="color: #d9534f; font-weight: bold;">
          Please return all books by ${new Date(order.dueDate).toLocaleDateString()} to avoid late fees.
        </p>

        <p>Your receipt is attached to this email.</p>

        <p>Best regards,<br/>Library Rental System</p>
      </div>
    `;

    const text = `
Rental Confirmation

Dear ${user.name},

Thank you for your rental! Your order has been confirmed.

Order ID: ${order._id}
Rental Date: ${new Date(order.rentalDate).toLocaleDateString()}
Due Date: ${new Date(order.dueDate).toLocaleDateString()}
Total Amount: $${order.totalAmount.toFixed(2)}

Rented Books:
${order.items.map((item) => `- ${item.bookTitle} - ${item.format} (Qty: ${item.quantity}) - $${item.subtotal.toFixed(2)}`).join("\n")}

Please return all books by ${new Date(order.dueDate).toLocaleDateString()} to avoid late fees.

Your receipt is attached to this email.

Best regards,
Library Rental System
    `;

    await sendEmail({
      to: user.email,
      subject,
      text,
      html,
      attachments: [
        {
          filename: `receipt-${order._id}.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    console.log(`Rental confirmation sent to ${user.email}`);
  } catch (error) {
    console.error("Failed to send rental confirmation:", error);
    // Don't throw error - email failure shouldn't rollback the order
  }
};

export default { sendRentalConfirmation };
