export const sendWhatsAppOrder = (order) => {
  const phone = "919807353944";

  let message = `🛒 New Project Order\n\n`;

  message += `Customer Details\n`;
  message += `Name: ${order.address.fullName}\n`;
  message += `Phone: ${order.address.phone}\n`;
  message += `College: ${order.address.college}\n`;
  message += `Address: ${order.address.address}\n`;
  message += `${order.address.city}, ${order.address.state} - ${order.address.pincode}\n\n`;

  message += `Projects:\n`;

  order.items.forEach((item) => {
    message += `${item.name}\n`;
    message += `Qty: ${item.quantity}\n`;
    message += `Price: ₹${item.price}\n\n`;
  });

  message += `Total: ₹${order.total}`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};