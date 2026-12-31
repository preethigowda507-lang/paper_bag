import React from "react";
function WhatsAppButton() {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "";

  if (!phoneNumber) return null;

  const message = "Hello! I would like to enquire about your brown kraft paper bags.";

  const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <span>☏</span> Chat with us
    </a>
  );
}

export default WhatsAppButton;
