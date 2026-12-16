"use client";

import { PrivacyHero } from "../privacy-hero";
import { PrivacyPolicy } from "../privacy-policy";

// ----------------------------------------------------------------------

export function PolicyView() {
  return (
    <div className="relative bg-gradient-to-b from-canvas/40 via-surface to-canvas/60 min-h-screen">
      <PrivacyHero />
      <PrivacyPolicy />
    </div>
  );
}

export default PolicyView;