import { HomeFaq } from "@/sections/home/home-faq";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export const metadata = {
  title: "FAQ",
  description: "Common questions about ordering, delivery, returns and payment.",
};

export default function Page() {
  return (
    <div className="container mx-auto px-2 py-4">
      <PageHero eyebrow="Help" title="Common questions" description="Ordering, delivery, returns and payment." />
      <HomeFaq />
    </div>
  );
}
