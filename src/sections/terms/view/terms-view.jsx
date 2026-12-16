"use client";

import { TermsHero } from "../terms-hero";
import { TermsConditions } from "../terms-conditions";

// ----------------------------------------------------------------------

export function TermsView() {
  return (
    <div className="relative bg-gradient-to-b from-canvas/40 via-surface to-canvas/60 min-h-screen">
      <TermsHero />
      <TermsConditions />
    </div>
  );
}

export default TermsView;