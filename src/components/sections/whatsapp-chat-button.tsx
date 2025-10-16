"use client";

import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppChatButton = () => {
  const [isPulsing, setIsPulsing] = useState(true);

  useEffect(() => {
    // The pulse animation is 2s long. Set timeout to stop after 3 cycles.
    const pulseTimer = setTimeout(() => {
      setIsPulsing(false);
    }, 6000);

    return () => clearTimeout(pulseTimer);
  }, []);

  return (
    <a
      href="https://wa.me/+916364903613"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-8 right-8 z-[1000] transition-transform duration-300 ease-in-out hover:scale-110"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="flex items-center rounded-full bg-[#25D366] text-white shadow-xl">
        <div className="relative flex h-[60px] w-[60px] flex-shrink-0 items-center justify-center">
          {isPulsing && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75"></span>
          )}
          <FaWhatsapp className="relative h-8 w-8 text-white" />
        </div>
        <div className="max-w-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-w-xs">
          <span className="whitespace-nowrap pr-6 font-semibold uppercase text-sm tracking-wider">
            CHAT WITH US ON WHATSAPP
          </span>
        </div>
      </div>
    </a>
  );
};

export default WhatsAppChatButton;