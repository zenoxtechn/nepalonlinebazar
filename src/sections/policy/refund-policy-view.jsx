"use client";

import { paths } from "@/routes/paths";
import { PageHero } from "@/components/page-hero";
import { Button, Card } from "@/components/ui";

// ----------------------------------------------------------------------

// Draft wording. The shop must confirm time limits and conditions before launch.
const SECTIONS = [
  {
    title: "Items that cannot be returned",
    text: "Opened hygiene or personal-care items, perishable goods and items marked non-returnable cannot be returned or refunded because of a change of mind.",
  },
  {
    title: "Damaged, faulty or wrong items",
    text: "If an item arrives damaged, is faulty or does not match your order, contact us with your order number and clear photos. We check it and then offer a repair, replacement or refund.",
  },
  {
    title: "Check your order on delivery",
    text: "Check the item, size and quantity when it arrives and tell us quickly if anything is wrong. Colours on a screen can differ slightly from the real product.",
  },
  {
    title: "Cancellations",
    text: "You can ask to cancel before your order is dispatched. Once it has shipped, the return process applies.",
  },
  {
    title: "How refunds are paid",
    text: "Approved refunds are returned by the original payment method or by bank transfer. We will confirm the method and timing with you.",
  },
];

export function RefundPolicyView() {
  return (
    <>
      <PageHero eyebrow="Fair and clear" title="Return and Refund Policy" description="What happens if something is wrong with your order." />

      <div className="mx-auto w-full max-w-3xl space-y-4 px-4 pb-16">
        <p role="note" className="rounded-2xl border border-dashed border-accent px-4 py-3 text-sm font-semibold text-ink">
          Draft for client review. These terms are not final.
        </p>

        {SECTIONS.map((section) => (
          <Card key={section.title}>
            <h2 className="font-display text-xl font-bold text-ink">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{section.text}</p>
          </Card>
        ))}

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Button href={paths.contact}>Contact us</Button>
          <Button href={paths.trackOrder} variant="outline">Track an order</Button>
        </div>
      </div>
    </>
  );
}
