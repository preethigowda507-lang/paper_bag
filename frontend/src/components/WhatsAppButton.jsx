
import React from "react";

function WhatsAppButton() {
  const phoneNumber = "917353105057";

  const message =
    "Hello Shree Guru Raghavendra! I would like to enquire about your brown kraft paper bags.";

  const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shree Guru Raghavendra on WhatsApp"
    >
      <span>☏</span> Chat with us
    </a>
  );
}

export default WhatsAppButton;
