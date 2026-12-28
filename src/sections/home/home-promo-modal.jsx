"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { Dialog, DialogPanel } from "@headlessui/react";

import { Button } from "@/components/ui";
import { SPRING } from "@/components/motion/tokens";

// ----------------------------------------------------------------------

export function HomePromoModal({ open, onClose, popupDialogData }) {
  const popups = Array.isArray(popupDialogData)
    ? popupDialogData.filter((popup) => popup?.is_active == 1)
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPopup = popups[currentIndex];

  if (!open || !currentPopup) return null;

  const title = currentPopup.title || "Promotion";

  // Closing shows the next popup, then closes after the last one
  const goToNext = () => {
    if (currentIndex < popups.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    } else {
      setCurrentIndex(0);
      onClose();
    }
  };

  return (
    <Dialog open onClose={goToNext} aria-label={title} className="relative z-[1300]">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          as={m.div}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={SPRING}
          // Width also follows the screen height, so the button stays in view on short screens
          className="max-h-full w-full max-w-[min(32rem,calc(100dvh-11rem))] overflow-y-auto rounded-3xl border border-line bg-surface p-4 text-ink shadow-soft md:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="font-script text-2xl text-accent">
              Special offer
              {popups.length > 1 && (
                <span className="ml-2 font-sans text-xs font-semibold text-muted">
                  {currentIndex + 1}/{popups.length}
                </span>
              )}
            </p>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Close"
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-canvas"
            >
              <X size={20} />
            </button>
          </div>

          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-canvas">
            <img
              src={currentPopup.image || "/assets/placeholder.png"}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>

          {currentPopup.link && (
            <Button href={currentPopup.link} onClick={onClose} size="lg" className="mt-4 w-full">
              {currentPopup.button_text || "Learn More"}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
