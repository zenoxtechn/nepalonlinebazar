"use client";

import { useAppSelector } from "@/redux/hooks";
import { CONFIG } from "@/global-config";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export function TermsHero() {
  const vendor = useAppSelector((state) => state.vendor?.vendor);
  const name = vendor?.vendor_name || CONFIG.appName;

  return (
    <PageHero
      eyebrow="Legal agreements"
      title="Terms & Conditions"
      description={`Please read these terms and conditions carefully before using the ${name} ecommerce platform and purchasing our products.`}
      chips={["Last Revised: August 2026", "Governing Law: Nepal", "Standard Merchant Terms"]}
    />
  );
}
