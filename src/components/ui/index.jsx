"use client";

// Shared building blocks. Colours come from theme/tokens.css only.

import { useId } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m } from "framer-motion";
import { Check, Inbox, UploadCloud, X } from "lucide-react";

import { RouterLink } from "@/routes/components";
import { SPRING } from "@/components/motion/tokens";

export const cn = (...args) => twMerge(clsx(args));

// ----------------------------------------------------------------------

const BUTTON = {
  primary: "bg-primary text-on-primary shadow-soft hover:brightness-110",
  accent: "bg-accent text-on-accent shadow-soft hover:brightness-110",
  glass: "glass text-ink hover:bg-surface",
  outline: "border border-line bg-transparent text-ink hover:bg-surface",
};

const SIZE = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-7 py-3.5 text-base",
};

export function Button({ href, variant = "primary", size = "md", className, children, ...other }) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold",
    "hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50",
    BUTTON[variant],
    SIZE[size],
    className
  );

  return href ? (
    <RouterLink href={href} className={classes} {...other}>
      {children}
    </RouterLink>
  ) : (
    <button type="button" className={classes} {...other}>
      {children}
    </button>
  );
}

export function Card({ className, children, ...other }) {
  return (
    <div className={cn("glass rounded-3xl p-5 md:p-6", className)} {...other}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, action, center }) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 md:mb-10",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && <p className="font-script text-2xl text-accent">{eyebrow}</p>}
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-muted md:text-lg">{description}</p>}
      </div>
      {action}
    </div>
  );
}

// ----------------------------------------------------------------------

const CONTROL =
  "w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink outline-none focus-visible:outline-2 focus-visible:outline-primary";

export function Field({ label, hint, error, as: Tag = "input", className, children, ...other }) {
  const id = useId();

  return (
    <label htmlFor={id} className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <Tag id={id} className={CONTROL} aria-invalid={Boolean(error)} {...other}>
        {children}
      </Tag>
      {(error || hint) && <span className={cn("text-sm", error ? "text-accent" : "text-muted")}>{error || hint}</span>}
    </label>
  );
}

export function FilterChips({ options, value, onChange, label = "Filter" }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant={option === value ? "primary" : "outline"}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}

// ----------------------------------------------------------------------

export function Modal({ open, onClose, title, children, side }) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-[1200]">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
      <div className={cn("fixed inset-0 flex", side ? "justify-end" : "items-center justify-center p-4")}>
        <DialogPanel
          as={m.div}
          initial={side ? { x: "100%" } : { opacity: 0, scale: 0.96 }}
          animate={side ? { x: 0 } : { opacity: 1, scale: 1 }}
          transition={SPRING}
          className={cn(
            "overflow-y-auto bg-surface p-6 text-ink shadow-soft",
            side ? "h-full w-full max-w-md" : "max-h-full w-full max-w-lg rounded-3xl"
          )}
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <DialogTitle className="font-display text-xl font-bold">{title}</DialogTitle>
            <button type="button" onClick={onClose} aria-label="Close" className="flex size-11 items-center justify-center rounded-full hover:bg-canvas">
              <X size={20} />
            </button>
          </div>
          {children}
        </DialogPanel>
      </div>
    </Dialog>
  );
}

export const Drawer = (props) => <Modal side {...props} />;

export function Stepper({ steps, current }) {
  return (
    <ol className="flex items-center gap-2">
      {steps.map((step, index) => (
        <li key={step} aria-current={index === current ? "step" : undefined} className="flex flex-1 flex-col gap-2">
          <span className="h-1.5 overflow-hidden rounded-full bg-line">
            <m.span
              className="block h-full origin-left bg-primary"
              initial={false}
              animate={{ scaleX: index <= current ? 1 : 0 }}
              transition={SPRING}
            />
          </span>
          <span className={cn("flex items-center gap-1 text-xs font-semibold md:text-sm", index <= current ? "text-ink" : "text-muted")}>
            {index < current && <Check size={14} aria-hidden="true" />}
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Table({ columns, rows, rowKey = "id" }) {
  return (
    <div tabIndex={0} role="region" aria-label="Table" className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-[32rem] text-left text-sm text-ink">
        <thead className="bg-canvas">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]} className="border-t border-line">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3">{row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Skeleton({ className }) {
  return <div aria-hidden="true" className={cn("rounded-2xl bg-line motion-safe:animate-pulse", className)} />;
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line px-6 py-12 text-center">
      <Inbox size={36} className="text-muted" aria-hidden="true" />
      <p className="font-display text-lg font-bold text-ink">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted">{description}</p>}
      {action}
    </div>
  );
}

export function PriceTag({ amount, from }) {
  return (
    <span className="font-display font-bold text-ink">
      {from && <span className="mr-1 text-xs font-medium text-muted">From</span>}
      Rs. {Number(amount).toLocaleString("en-IN")}
    </span>
  );
}

export function StatusBadge({ children, tone = "primary" }) {
  const tones = { primary: "border-primary text-primary-ink", secondary: "border-secondary text-secondary", accent: "border-accent text-accent" };

  return <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

export function FileDrop({ label, hint, accept, onFiles }) {
  return (
    <label
      // Without these a dropped file replaces the page
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onFiles?.([...event.dataTransfer.files]);
      }}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-line bg-surface px-6 py-10 text-center hover:border-primary focus-within:border-primary">
      <UploadCloud size={32} className="text-primary-ink" aria-hidden="true" />
      <span className="font-semibold text-ink">{label}</span>
      {hint && <span className="text-sm text-muted">{hint}</span>}
      <input type="file" multiple accept={accept} className="sr-only" onChange={(event) => {
        onFiles?.([...event.target.files]);
        event.target.value = ""; // so a removed file can be picked again
      }} />
    </label>
  );
}
