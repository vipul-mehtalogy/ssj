'use client';
import { WhatsappIcon } from '@/components/common/BrandIcons';
import type { Product } from '@/types/catalog';
import type { MouseEvent } from 'react';
import { trackEvent } from '@/utils/analytics';

interface OrderViaWhatsappButtonProps {
  product: Product;
  title?: string;
  className?: string;
}

export default function OrderViaWhatsappButton({
  product,
  title = 'Order via WhatsApp',
  className = '',
}: OrderViaWhatsappButtonProps) {
  const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP;

  if (!rawWhatsApp) return null;

  const sanitizedWhatsApp = rawWhatsApp.replace(/[^0-9]/g, '');

  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://sapnashrijewellers.in').replace(/\/+$/, '');

  const productUrl = `${baseUrl}/p/${product.id}/`;

  const message = `
Hello,

I would like to get more information about this jewelry piece and inquire about any available discounts:

🔹 Product: ${product.name}
🔹 Link: ${productUrl}

Please share the best price and delivery time frame.
`.trim();

  const whatsappUrl = `https://wa.me/${sanitizedWhatsApp}?text=${encodeURIComponent(message)}`;

  const accessibleLabel = `Order on WhatsApp: ${product.name} (Order ${product.name} via WhatsApp enquiry)`;

  const handleClick = (_event: MouseEvent<HTMLAnchorElement>) => {
    trackEvent('OrderViaWhatsApp', {
      button_name: 'OrderViaWhatsApp',
      page_type: 'product',
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Order ${product.name} via WhatsApp`}
      aria-label={accessibleLabel}
      onClick={handleClick}
      className={`bg-surface focus:ring-offset-background inline-flex items-center justify-center gap-3 rounded-2xl px-5 py-3 shadow-sm transition-[transform,border-color,box-shadow] duration-150 ease-out will-change-[transform] hover:scale-[1.01] hover:border-[#128C7E] hover:shadow-md focus:ring-2 focus:ring-[#128C7E] focus:ring-offset-2 focus:outline-none active:scale-95 ${className} `}
    >
      <WhatsappIcon className="h-7 w-7 shrink-0 text-[#128C7E] sm:h-8 sm:w-8" aria-hidden="true" />

      <div className="flex flex-col text-left leading-tight">
        <span className="text-foreground text-sm font-semibold sm:text-base">{title}</span>

        <span className="text-[11px] font-medium text-emerald-700 sm:text-xs">
          Click for offers &amp; instant assistance
        </span>
      </div>

      <span className="sr-only">for {product.name} (opens in a new tab)</span>
    </a>
  );
}
