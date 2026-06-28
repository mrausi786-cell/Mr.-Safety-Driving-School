import React from 'react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/61410394248"
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="32"
        height="32"
        fill="currentColor"
      >
        <path d="M12.01 2.014a9.966 9.966 0 0 0-8.62 4.966L2 15l8.034-1.39a9.97 9.97 0 1 0 1.976-11.596zM15.424 16.5a.656.656 0 0 1-.908.196c-.273-.173-1.636-1.04-3.51-2.91-1.87-1.87-2.738-3.237-2.91-3.51a.656.656 0 0 1 .196-.908l1.096-1.096a.656.656 0 0 0 .195-.733l-1.32-3.17a.656.656 0 0 0-.91-.322c-.628.28-1.503.765-1.503 1.95 0 1.345.545 3.01 2.76 5.226 2.217 2.215 3.88 2.76 5.225 2.76 1.185 0 1.67-.875 1.95-1.503a.656.656 0 0 0-.322-.91l-3.17-1.32a.656.656 0 0 0-.733.195l-1.096 1.096z"/>
      </svg>
    </a>
  );
};

export default FloatingWhatsApp;
