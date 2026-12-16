"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getProfileRequest } from "@/redux/actions";

import { CartOverview } from "../cart-overview";
import { CartSteps } from "../cart-steps";
import { CartBillingAddress } from "../cart-billing-address";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

const CHECKOUT_STEPS = ["Cart", "Billing & address"];

export function CartView() {
  const dispatch = useAppDispatch();

  const { activeStep } = useAppSelector((state) => state.cart);
  const { isLogin } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isLogin) {
      dispatch(getProfileRequest());
    }
  }, [isLogin, dispatch]);

  return (
    <div className="container max-w-7xl mx-auto mt-0 mb-20">
      <PageHero eyebrow="Almost there" title="Your Cart" description="Check your items and quantities before you order." />

      {/* <div className="flex justify-start">
        <div className="w-full md:w-2/3">
          <CartSteps steps={CHECKOUT_STEPS} activeStep={activeStep} />
        </div>
      </div> */}

      <>
        {activeStep === 0 && <CartOverview />}
        {activeStep === 1 && <CartBillingAddress />}
      </>
    </div>
  );
}