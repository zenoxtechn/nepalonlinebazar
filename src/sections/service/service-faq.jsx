
"use client";

import { useState } from "react";

import { useAppSelector } from "@/redux/hooks";

import { Iconify } from "@/components/iconify";
import { htmlToPlainText } from "@/utils/html-text";
import { useGetHomeFaqs } from "@/api/home";

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function ServiceFaq() {
  const { vendor } = useAppSelector((state) => state.vendor);
  const { faqs } = useGetHomeFaqs();

  const [expanded, setExpanded] = useState(0);

  const primaryColor = "var(--primary)";
  const secondaryColor = "var(--secondary)";

  const toggleAccordion = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  if (!faqs.length) return null;

  return (
    <section className="bg-canvas py-6 md:py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          {/* LEFT SIDE */}
          <div className="md:col-span-5">
            <div className="space-y-6 md:sticky md:top-24">
              <p
                className="text-sm font-bold uppercase tracking-[0.2em]"
                style={{ color: primaryColor }}
              >
                FAQ
              </p>

              <div>
                <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
                  Frequently Asked
                </h2>

                <span
                  className="mt-2 block text-3xl font-extrabold md:text-5xl"
                  style={{ color: primaryColor }}
                >
                  Questions
                </span>
              </div>

              <p className="leading-8 text-muted">
                Find answers to common questions about our services,
                policies, and more.
              </p>

              {/* Contact Card */}
              <div
                className="rounded-3xl p-6 text-white"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                }}
              >
                <div className="space-y-3">
                  <Iconify
                    icon="solar:chat-round-call-bold-duotone"
                    width={40}
                  />

                  <h3 className="text-lg font-bold">
                    Still have questions?
                  </h3>

                  <p className="text-sm leading-6 text-white/90">
                    Can't find the answer you're looking for?
                    Our support team is here to help.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="md:col-span-7">
            <div className="space-y-4">
              {faqs.map((item, index) => {
                const isOpen = expanded === index;

                return (
                  <div
                    key={index}
                    className={`overflow-hidden rounded-2xl border bg-surface transition-all duration-300 ${isOpen
                      ? "shadow-lg"
                      : "hover:border-line"
                      }`}
                    style={{
                      borderColor: isOpen
                        ? primaryColor
                        : "rgba(0,0,0,0.08)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      className="flex w-full items-center justify-between px-6 py-5 text-left"
                    >
                      <h3
                        className={`font-semibold transition-colors ${isOpen
                          ? ""
                          : "text-ink"
                          }`}
                        style={{
                          color: isOpen
                            ? primaryColor
                            : undefined,
                        }}
                      >
                        {htmlToPlainText(item.question)}
                      </h3>

                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg transition-all"
                        style={{
                          backgroundColor: isOpen
                            ? primaryColor
                            : "#F3F4F6",
                          color: isOpen
                            ? "#fff"
                            : "#111827",
                        }}
                      >
                        <Iconify
                          icon={
                            isOpen
                              ? "solar:minus-outline"
                              : "solar:add-outline"
                          }
                          width={18}
                        />
                      </div>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${isOpen
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6">
                          <p className="leading-8 text-muted">
                            {htmlToPlainText(item.answer)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}