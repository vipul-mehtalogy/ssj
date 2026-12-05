'use client';

import { WhatsappIcon } from '@/components/common/BrandIcons';
import { trackEvent } from '@/utils/analytics';

interface FloatingWhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
  className?: string;
}

export default function FloatingWhatsAppButton({
  phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP,
  defaultMessage = 'Hello! I have a question about your jewellery collection and services.',
  className = '',
}: FloatingWhatsAppButtonProps) {
  if (!phoneNumber) return null;

  const sanitizedNumber = phoneNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodedText}`;

  const handleClick = () => {
    // Capture page context at the time of clicking
    const path = window.location.pathname;

    trackEvent('whatsapp_click', {
      button_name: 'floating_whatsapp',
      button_location: 'floating',
      contact_method: 'whatsapp',
      page_path: path,
      page_title: document.title,
      link_url: whatsappUrl,
    });
  };

  return (
    <aside
      aria-label="Direct customer support contact"
      className={`fixed right-5 bottom-16 z-40 flex flex-col items-end sm:right-8 sm:bottom-8 ${className}`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with customer support at +${sanitizedNumber} (opens in a new tab)`}
        title={`Chat on WhatsApp: +${sanitizedNumber} (opens in a new tab)`}
        onClick={handleClick}
        className="focus:ring-offset-background inline-flex items-center justify-center rounded-full bg-[#128C7E] p-3.5 text-white shadow-xl transition-[transform,background-color] duration-150 ease-out will-change-[transform] hover:scale-105 hover:bg-[#075E54] focus:ring-2 focus:ring-[#128C7E] focus:ring-offset-2 focus:outline-none active:scale-95 sm:p-4"
      >
        <WhatsappIcon className="h-7 w-7 shrink-0 text-white sm:h-8 sm:w-8" aria-hidden="true" />
        <span className="sr-only">Contact support on WhatsApp (opens in a new tab)</span>
      </a>
    </aside>
  );
}
