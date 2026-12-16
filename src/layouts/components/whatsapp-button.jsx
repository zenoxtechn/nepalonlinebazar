"use client";

import { CONFIG } from "@/global-config";
import { useAppSelector } from "@/redux/hooks";
import { Iconify } from "@/components/iconify";

// ----------------------------------------------------------------------

export function WhatsAppButton() {
  const { vendor } = useAppSelector((state) => state.vendor);
  const appName = vendor?.vendor_name || CONFIG.appName;

  // wa.me takes the number with its country code and digits only
  const number = CONFIG.whatsappNumber.replace(/\D/g, "");
  const message = `Hello ${appName}, I would like to ask about your services.`;

  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed right-4 bottom-[calc(var(--layout-nav-mobile-bottom-height,64px)+1rem)] z-[1090] flex size-12 md:size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:shadow-xl md:bottom-6 md:right-6"
    >
      <Iconify icon="mdi:whatsapp" width={32} />
    </a>
  );
}
