"use client";

import { useState } from "react";

import { PageHero } from "@/components/page-hero";
import { useAppSelector } from "@/redux/hooks";
import { useRouter } from "@/routes/hooks";
import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";
import { whatsappLink } from "@/utils/whatsapp";
import { useBrandColor } from "@/utils/use-brand-color";

// ----------------------------------------------------------------------

export function TrackOrderView() {
  const router = useRouter();
  const brandColor = useBrandColor();
  const { isLogin } = useAppSelector((state) => state.auth);
  const [orderNumber, setOrderNumber] = useState("");

  const message = orderNumber.trim()
    ? `Hello, please tell me the status of my order ${orderNumber.trim()}.`
    : "Hello, please tell me the status of my order.";

  return (
    <div className="container mx-auto max-w-xl px-3 pb-12">
      <PageHero eyebrow="Orders" title="Track your order" />

      <div className="space-y-5 rounded-3xl border border-line bg-surface p-5 md:p-8">
        {isLogin ? (
          <>
            <p className="text-muted">Your orders and their current status are in My Orders.</p>
            <button
              type="button"
              onClick={() => router.push(paths.order.root)}
              className="w-full rounded-xl px-4 py-3 font-bold text-white"
              style={{ backgroundColor: brandColor }}
            >
              View my orders
            </button>
          </>
        ) : (
          <>
            <p className="text-muted">Sign in to see your orders and their current status.</p>
            <RouterLink
              href={`${paths.auth.signIn}?returnTo=${encodeURIComponent(paths.order.root)}`}
              className="block rounded-xl px-4 py-3 text-center font-bold text-white"
              style={{ backgroundColor: brandColor }}
            >
              Sign in
            </RouterLink>
          </>
        )}

        <div className="border-t border-dashed border-line pt-5">
          <label htmlFor="order-number" className="text-sm font-semibold text-ink">
            Or ask us on WhatsApp
          </label>
          <span className="mt-1 flex rounded-xl border border-line focus-within:ring-2 focus-within:ring-primary">
            <input
              id="order-number"
              value={orderNumber}
              maxLength={40}
              onChange={(event) => setOrderNumber(event.target.value)}
              placeholder="Order number (optional)"
              className="w-full rounded-xl bg-transparent px-4 py-3 outline-none"
            />
          </span>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-[#0f7a41] px-4 py-3 text-center font-bold text-white"
          >
            Ask about my order
          </a>
        </div>
      </div>
    </div>
  );
}
