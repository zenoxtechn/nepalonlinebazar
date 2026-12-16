"use client";

import { useAppSelector } from "@/redux/hooks";
import { CONFIG } from "@/global-config";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export function PrivacyHero() {
  const vendor = useAppSelector((state) => state.vendor?.vendor);
  const name = vendor?.vendor_name || CONFIG.appName;

  return (
    <PageHero
      eyebrow="Data protection and privacy"
      title="Privacy Policy"
      description={`Learn how ${name} collects, secures, uses, and respects your personal information when using our ecommerce services.`}
      chips={["Effective: August 2026", "256-Bit SSL Encryption", "Zero Unauthorized Sharing"]}
    />
  );
}
