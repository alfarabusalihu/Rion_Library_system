import PDFDocument from "pdfkit";

export const generateRentalReceipt = (order, user) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const chunks = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      // Header
      doc
        .fontSize(20)
        .font("Helvetica-Bold")
        .text("Library Rental Receipt", { align: "center" })
        .moveDown();

      // Order Info
      doc
        .fontSize(10)
        .font("Helvetica")
        .text(`Order ID: ${order._id}`, { align: "right" })
        .text(`Date: ${new Date(order.rentalDate).toLocaleDateString()}`, {
          align: "right",
        })
        .moveDown();

      // Customer Info
      doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .text("Customer Information")
        .fontSize(10)
        .font("Helvetica")
        .text(`Name: ${user.name}`)
        .text(`Email: ${user.email}`)
        .moveDown();

      // Rental Details
      doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .text("Rental Details")
        .fontSize(10)
        .font("Helvetica")
        .text(`Rental Date: ${new Date(order.rentalDate).toLocaleDateString()}`)
        .text(`Due Date: ${new Date(order.dueDate).toLocaleDateString()}`)
        .text(`Payment Status: ${order.paymentStatus.toUpperCase()}`)
        .moveDown();

      // Items Table Header
      doc.fontSize(12).font("Helvetica-Bold").text("Rented Books").moveDown(0.5);

      const tableTop = doc.y;
      const itemX = 50;
      const formatX = 300;
      const qtyX = 380;
      const feeX = 430;
      const subtotalX = 500;

      doc
        .fontSize(10)
        .font("Helvetica-Bold")
        .text("Book", itemX, tableTop)
        .text("Format", formatX, tableTop)
        .text("Qty", qtyX, tableTop)
        .text("Fee", feeX, tableTop)
        .text("Subtotal", subtotalX, tableTop);

      doc
        .moveTo(itemX, tableTop + 15)
        .lineTo(subtotalX + 50, tableTop + 15)
        .stroke();

      // Items
      let yPosition = tableTop + 25;
      doc.font("Helvetica").fontSize(9);

      order.items.forEach((item) => {
        if (yPosition > 700) {
          doc.addPage();
          yPosition = 50;
        }

        const bookTitle =
          item.bookTitle.length > 35
            ? item.bookTitle.substring(0, 32) + "..."
            : item.bookTitle;

        doc
          .text(bookTitle, itemX, yPosition)
          .text(item.format, formatX, yPosition)
          .text(item.quantity.toString(), qtyX, yPosition)
          .text(`$${item.unitFee.toFixed(2)}`, feeX, yPosition)
          .text(`$${item.subtotal.toFixed(2)}`, subtotalX, yPosition);

        yPosition += 20;
      });

      // Total
      doc
        .moveTo(itemX, yPosition)
        .lineTo(subtotalX + 50, yPosition)
        .stroke();

      yPosition += 10;
      doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .text(`Total Amount: $${order.totalAmount.toFixed(2)}`, subtotalX - 50, yPosition, {
          align: "right",
        });

      // Footer
      doc
        .moveDown(2)
        .fontSize(9)
        .font("Helvetica")
        .text("Thank you for using our library rental service!", { align: "center" })
        .text("Please return all books by the due date to avoid late fees.", {
          align: "center",
        });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

export default { generateRentalReceipt };
