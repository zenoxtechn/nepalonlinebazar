"use client";

import { useBoolean } from "minimal-shared/hooks";
import { useAppSelector } from "@/redux/hooks";
import { readableOn } from "@/theme/color.mjs";

import { Logo } from "@/components/logo";

import { NavMobile, NavMobileBottom } from "./nav/mobile";
import { NavDesktop } from "./nav/desktop";
import { Footer } from "./footer";
import { LayoutSection } from "../core/layout-section";
import { HeaderSection } from "../core/header-section";

import { mainNavData } from "../nav-config-main";
import { mobileNavData } from "../nav-config-mobile";
import { accountNavData } from "../nav-config-account";

import { MenuButton } from "../components/menu-button";
import { SignInButton } from "../components/sign-in-button";
import { CartButton } from "../components/cart-button";
import { WishlistButton } from "../components/wishlist-button";
import { ProductSearchbar } from "../components/product-searchbar";
import { OrderButton } from "../components/order-button";
import { AccountPopover } from "../components/account-popover";
import { ThemeToggleButton } from "../components/theme-toggle-button";
import { DarkBrandColors } from "../components/dark-brand-colors";
import { WhatsAppButton } from "../components/whatsapp-button";

import { useGetPages, useGetCategories } from "@/api";
import { paths } from "@/routes/paths";
import Link from "next/link";

export function MainLayout({
  sx,
  cssVars,
  children,
  slotProps,
  layoutQuery = "md",
}) {
  const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

  const { isLogin } = useAppSelector((state) => state.auth);
  const { vendor } = useAppSelector((state) => state.vendor);

  const { pages } = useGetPages();
  const { categories } = useGetCategories();

  // My Orders and Profile are only for signed-in users
  const loginOnlyPaths = [paths.order.root, paths.profile.root];
  const mobileNavigationData = [...mobileNavData, ...pages].filter(
    (item) => isLogin || !loginOnlyPaths.includes(item.path)
  );

  // Lighter version of a CMS colour, so it stays readable on the dark page
  const tint = (color) => (color ? `color-mix(in srgb, ${color} 40%, white)` : "");

  const vendorCssVars = {
    ...cssVars,
    "--vendor-primary-color": vendor?.primary_color || "",
    "--vendor-secondary-color": vendor?.secondary_color || "",
    "--palette-primary-main": vendor?.primary_color || "",
    "--palette-secondary-main": vendor?.secondary_color || "",
    "--brand-primary": vendor?.primary_color || "",
    "--brand-on-primary": readableOn(vendor?.primary_color) || "",
    "--brand-primary-dark": tint(vendor?.primary_color),
    "--brand-secondary": vendor?.secondary_color || "",
    "--brand-on-secondary": readableOn(vendor?.secondary_color) || "",
    "--brand-secondary-dark": tint(vendor?.secondary_color),
  };

  const renderHeader = () => {
    const headerSlots = {
      leftArea: (
        <div className="flex items-center">
          {/* Mobile menu button */}
          <MenuButton
            onClick={onOpen}
            className="mr-2 -ml-1 lg:hidden"
          />

          {/* Mobile nav drawer */}
          <NavMobile
            data={mobileNavigationData}
            open={open}
            onClose={onClose}
            categories={categories}
          />

          {/* Logo */}
          <Logo className="h-[45px] w-[120px] lg:h-24 lg:w-36" />

          {/* <Link href={paths.home} className="ml-3 hidden whitespace-nowrap leading-tight 2xl:block">
            <span className="block font-display text-lg font-extrabold tracking-tight text-ink">
              {vendor?.vendor_name}
            </span>
            <span className="text-gradient block text-xs font-bold uppercase tracking-[0.25em]">
              Shop · Save · Smile
            </span>
          </Link> */}
        </div>
      ),

      centerArea: (
        <>
          <div className="hidden shrink-0 lg:block">
            <NavDesktop
              categories={categories}
              mainNavData={mainNavData}
              secondaryNavData={pages}
            />
          </div>
        </>
      ),

      rightArea: (
        <div className="flex items-center gap-1.5 pl-2 sm:gap-2">
          <ProductSearchbar />

          <ThemeToggleButton />

          {isLogin && (
            <span className="hidden sm:contents">
              <WishlistButton />
            </span>
          )}

          <CartButton />
          <span className="hidden sm:contents">
            <OrderButton />
          </span>

          {isLogin ? (
            <AccountPopover data={accountNavData} />
          ) : (
            <SignInButton />
          )}
        </div>
      ),
    };

    return (
      <HeaderSection
        layoutQuery={layoutQuery}
        {...slotProps?.header}
        slots={{ ...headerSlots, ...slotProps?.header?.slots }}
        slotProps={slotProps?.header?.slotProps}
        sx={slotProps?.header?.sx}
      />
    );
  };

  const renderFooter = () => (
    <Footer
      layoutQuery={layoutQuery}
      pages={pages}
      categories={categories}
      sx={slotProps?.footer?.sx}
    />
  );

  const renderMain = () => (
    <main className="flex flex-col p-2">
      {children}
    </main>
  );

  const renderNavMobile = () => (
    <div className={`md:hidden`}>
      <NavMobileBottom />
    </div>
  );

  return (
    <LayoutSection
      headerSection={renderHeader()}
      footerSection={renderFooter()}
      navMobileSection={renderNavMobile()}
      cssVars={vendorCssVars}
      sx={sx}
    >
      {renderMain()}
      <WhatsAppButton />
      <DarkBrandColors />
    </LayoutSection>
  );
}