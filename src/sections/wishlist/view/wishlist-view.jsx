"use client";


import { WishlistOverview } from "../wishlist-overview";
import { PageHero } from "@/components/page-hero";

export function WishlistView() {
  return (
    <div className="container max-w-6xl my-5 mx-auto md:px-5 px-2 py-5"  >
      <PageHero eyebrow="Saved for later" title="Your Wishlist" description="Products you have saved." />

      <WishlistOverview />
    </div>
  );
}
