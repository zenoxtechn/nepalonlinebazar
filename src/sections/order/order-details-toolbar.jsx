
"use client";

import { useState } from "react";
import { useBoolean } from "minimal-shared/hooks";

import { fDateTime } from "@/utils/format-time";
import { Iconify } from "@/components/iconify";
import { Label } from "@/components/label";

import { OrderUpdateForm } from "./order-update-form";
import { OrderAddressUpdateForm } from "./order-address-update-form";

// ----------------------------------------------------------------------

export function OrderDetailsToolbar({
  status,
  backHref,
  createdAt,
  orderNumber,
  orderId,
}) {
  const openOrderUpdateForm = useBoolean();
  const openOrderAddressUpdateForm = useBoolean();

  const [updateStatus, setUpdateStatus] = useState("");

  const isDone = ["delivered", "completed"].includes(status);
  const isLocked = ["cancelled", "returned"].includes(status);

  const handleAction = (newStatus) => {
    setUpdateStatus(newStatus);
    openOrderUpdateForm.onTrue();
  };

  // ----------------------------------------------------------------------
  // STATUS STYLE (clean badge system)
  // ----------------------------------------------------------------------

  const statusStyles = {
    completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    delivered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    confirmed:
      "bg-[color-mix(in_srgb,var(--vendor-primary-color,#111827)_10%,white)] text-[var(--vendor-primary-color,#111827)]",
    processing: "bg-primary/10 text-primary-ink",
    pending: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
    cancelled: "bg-red-500/10 text-red-600 dark:text-red-300",
    returned: "bg-canvas text-muted",
  };

  const statusClass =
    statusStyles[status] ||
    "bg-canvas text-muted";

  // ----------------------------------------------------------------------

  return (
    <>
      {/* HEADER CARD */}
      <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-sm md:flex-row md:items-center md:justify-between">

        {/* LEFT */}
        <div className="flex items-start gap-3">

          {/* BACK */}
          <a
            href={backHref}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas text-muted transition hover:bg-canvas"
          >
            <Iconify icon="eva:arrow-ios-back-fill" />
          </a>

          {/* INFO */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">

              <h1 className="text-xl font-semibold text-ink md:text-2xl">
                Order #{orderNumber}
              </h1>

              <span
                className={[
                  "rounded-full px-2.5 py-1 text-xs font-medium",
                  statusClass,
                ].join(" ")}
              >
                {status}
              </span>
            </div>

            <p className="text-sm text-muted">
              Created {fDateTime(createdAt)}
            </p>
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        {!isLocked && (
          <div className="flex flex-wrap items-center gap-2 md:justify-end">

            {isDone ? (
              <button
                onClick={() => handleAction("returned")}
                className="rounded-xl bg-red-500/10 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-300 transition hover:bg-red-500/10"
              >
                Return Order
              </button>
            ) : (
              <>
                <button
                  onClick={() =>
                    handleAction("cancelled")
                  }
                  className="rounded-xl bg-canvas px-4 py-2 text-sm font-medium text-muted transition hover:bg-canvas"
                >
                  Cancel
                </button>

                <button
                  onClick={openOrderAddressUpdateForm.onTrue}
                  className="rounded-xl bg-[var(--vendor-primary-color,#111827)] px-4 py-2 text-sm font-medium text-white transition hover:brightness-90"
                >
                  Change Address
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* MODALS */}
      {orderId && (
        <OrderUpdateForm
          open={openOrderUpdateForm.value}
          onClose={openOrderUpdateForm.onFalse}
          orderUpdateData={{
            id: orderId,
            status: updateStatus,
          }}
        />
      )}

      {orderId && (
        <OrderAddressUpdateForm
          open={openOrderAddressUpdateForm.value}
          onClose={openOrderAddressUpdateForm.onFalse}
          orderUpdateData={{
            id: orderId,
            status,
          }}
        />
      )}
    </>
  );
}