"use client";

import { CONFIG } from "@/global-config";
import { useAppSelector } from "@/redux/hooks";
import { useGetSocialMediaData } from "@/api/social-media";
import { Iconify } from "@/components/iconify";

// ----------------------------------------------------------------------

// Floating chat and social buttons. Facebook and Messenger use the page saved in the CMS.
export function WhatsAppButton() {
  const { vendor } = useAppSelector((state) => state.vendor);
  const { socialMediaData } = useGetSocialMediaData();
  const appName = vendor?.vendor_name || CONFIG.appName;

  // wa.me takes the number with its country code and digits only
  const number = CONFIG.whatsappNumber.replace(/\D/g, "");
  const message = `Hello ${appName}, I would like to ask about your services.`;

  const facebook = socialMediaData.find((social) => social.platform === "Facebook")?.url;
  // m.me takes the page's username, or its numeric id for profile.php?id= links
  const page = facebook?.match(/facebook\.com\/(?:profile\.php\?id=)?([^/?#&]+)/i)?.[1];

  const links = [
    facebook && {
      label: "Visit our Facebook page",
      href: /^https?:/i.test(facebook) ? facebook : `https://${facebook}`,
      icon: "fa6-brands:facebook-f",
      color: "bg-[#1877F2]",
    },
    page && {
      label: "Chat with us on Messenger",
      href: `https://m.me/${page}`,
      icon: "fa6-brands:facebook-messenger",
      color: "bg-linear-to-tr from-[#0099FF] via-[#A033FF] to-[#FF5C87]",
    },
    {
      label: "Chat with us on WhatsApp",
      href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      icon: "fa6-brands:whatsapp",
      color: "bg-[#25D366]",
    },
  ].filter(Boolean);

  return (
    <div className="fixed right-4 bottom-[calc(var(--layout-nav-mobile-bottom-height,64px)+1rem)] z-[1090] flex flex-col gap-3 md:bottom-6 md:right-6">
      {links.map(({ label, href, icon, color }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`flex size-12 md:size-14 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white/80 transition hover:scale-110 hover:shadow-xl ${color}`}
        >
          <Iconify icon={icon} width={28} />
        </a>
      ))}
    </div>
  );
}
