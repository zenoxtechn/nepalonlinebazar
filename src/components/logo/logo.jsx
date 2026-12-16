
import { useId, useState, forwardRef } from "react";
import { mergeClasses } from "minimal-shared/utils";

import { CONFIG } from "@/global-config";

import { useAppSelector } from "@/redux/hooks";

import { RouterLink } from "@/routes/components";

import { logoClasses } from "./classes";

// ----------------------------------------------------------------------

export const Logo = forwardRef((props, ref) => {
  const { vendor } = useAppSelector((state) => state.vendor);

  const {
    className,
    href = "/",
    isSingle = true,
    disabled,
    sx,
    ...other
  } = props;

  // The file that failed, so a newly uploaded logo is tried again
  const [broken, setBroken] = useState(null);
  const initials = (vendor?.vendor_name || CONFIG.appName)
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const logo =
    vendor?.logo && broken !== vendor.logo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt=""
        src={vendor.logo}
        onError={() => setBroken(vendor.logo)}
        className="size-full object-contain"
      />
    ) : (
      <span aria-hidden="true" className="flex size-full items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent font-display text-xl font-extrabold text-on-primary">
        {initials}
      </span>
    );

  return (
    <RouterLink
      ref={ref}
      href={href}
      className={mergeClasses([
        logoClasses.root,
        // Base styles (replaces LogoRoot styled(Link))
        "flex-shrink-0 text-transparent inline-flex align-middle no-underline",
        // Size: single = 40×40, full = 102×36
        isSingle ? "w-16 h-16" : "w-[120px] h-10",
        // Disabled
        disabled && "pointer-events-none",
        className,
      ])}
      {...other}
    >
      {logo}
      <span className="sr-only">{vendor?.vendor_name || CONFIG.appName} home</span>
    </RouterLink>
  );
});