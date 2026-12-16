"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  Button, Card, Drawer, EmptyState, Field, FileDrop, FilterChips, Modal, PriceTag,
  SectionHeading, Skeleton, StatusBadge, Stepper, Table,
} from "@/components/ui";

const STEPS = ["Cart", "Address", "Payment", "Review"];

export function StyleguideView() {
  const [chip, setChip] = useState("All");
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(null);

  return (
    <div className="container mx-auto flex flex-col gap-10 px-4 py-10">
      <SectionHeading eyebrow="Design system" title="Shared components" description="Switch light and dark in the header." />

      <div className="flex flex-wrap gap-3">
        {["primary", "accent", "glass", "outline"].map((variant) => (
          <Button key={variant} variant={variant}>{variant}</Button>
        ))}
        <Button disabled>disabled</Button>
        <Button variant="outline" onClick={() => toast.success("Saved")}>Show toast</Button>
        <Button variant="outline" onClick={() => setOpen("modal")}>Open modal</Button>
        <Button variant="outline" onClick={() => setOpen("drawer")}>Open drawer</Button>
      </div>

      <Modal open={open === "modal"} onClose={() => setOpen(null)} title="Modal">Dialog content.</Modal>
      <Drawer open={open === "drawer"} onClose={() => setOpen(null)} title="Drawer">Drawer content.</Drawer>

      <FilterChips options={["All", "Electronics", "Fashion", "Home"]} value={chip} onChange={setChip} />

      <Card className="flex flex-col gap-4">
        <Stepper steps={STEPS} current={step} />
        <Button variant="outline" className="self-start" onClick={() => setStep((step + 1) % STEPS.length)}>Next step</Button>
      </Card>

      <Card className="grid gap-4 md:grid-cols-2">
        <Field label="Quantity" type="number" hint="Items" />
        <Field label="Email" type="email" error="Enter a valid email" />
        <Field label="Size" as="select"><option>Medium</option></Field>
        <Field label="Delivery notes" as="textarea" rows={3} />
      </Card>

      <FileDrop label="Upload a photo" hint="JPG, PNG" />

      <div className="flex flex-wrap items-center gap-3">
        <PriceTag amount={125000} from />
        <StatusBadge>Packing</StatusBadge>
        <StatusBadge tone="secondary">Ready</StatusBadge>
        <StatusBadge tone="accent">Delayed</StatusBadge>
      </div>

      <Table
        columns={[{ key: "order", label: "Order" }, { key: "item", label: "Item" }, { key: "total", label: "Total" }]}
        rows={[{ id: 1, order: "SAMPLE-001", item: "Wireless earbuds", total: "Rs. 2,400" }]}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-40" />
        <EmptyState title="Your cart is empty" description="Add something to see it here." />
      </div>
    </div>
  );
}
