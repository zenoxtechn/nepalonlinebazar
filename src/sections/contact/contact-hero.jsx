
"use client";

import { useState } from "react";

import { useAppSelector } from "@/redux/hooks";
import { CONFIG } from "@/global-config";
import { Iconify } from "@/components/iconify";
import { toast } from "@/components/snackbar";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export function ContactHero() {
  const vendor = useAppSelector((state) => state.vendor.vendor);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key, label) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const cards = [
    { key: "address", label: "Visit us", icon: "solar:map-point-wave-bold-duotone", value: vendor?.address || "Main Street, Kathmandu, Nepal", copy: vendor?.address, name: "Address" },
    { key: "phone", label: "Direct line", icon: "solar:phone-calling-rounded-bold-duotone", value: vendor?.contact_info || "+977-9800000000", copy: vendor?.contact_info, name: "Phone number" },
    { key: "hours", label: "Operating hours", icon: "solar:clock-circle-bold-duotone", value: "Open every day, 24 hours" },
  ];

  return (
    <PageHero
      eyebrow={vendor?.vendor_name || CONFIG.appName}
      title="Let's Start a Conversation"
      description="Need help with an order, a delivery, a return or a product? Reach out anytime and our team will get back to you promptly."
      chips={["< 2 Hr Rapid Response", "100% Dedicated Care", "24/7 Inquiry Portal"]}
    >
      <div className="mx-auto mt-8 grid max-w-4xl gap-4 text-left md:grid-cols-3">
        {cards.map((card) => {
          const Tag = card.copy ? "button" : "div";

          return (
            <Tag
              key={card.key}
              {...(card.copy && {
                type: "button",
                onClick: () => handleCopy(card.copy, card.key, card.name),
              })}
              className="glass flex items-center gap-3 rounded-3xl p-4 text-left"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary-ink">
                <Iconify icon={card.icon} width={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-wider text-muted">{card.label}</span>
                <span className="block break-words text-sm font-semibold text-ink">{card.value}</span>
              </span>
              {card.copy && (
                <Iconify
                  icon={copiedKey === card.key ? "solar:check-circle-bold" : "solar:copy-bold-duotone"}
                  width={18}
                  className="shrink-0 text-muted"
                />
              )}
            </Tag>
          );
        })}
      </div>
    </PageHero>
  );
}
