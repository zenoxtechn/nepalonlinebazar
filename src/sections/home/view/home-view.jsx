"use client";

import { useState } from "react";

import { useAppSelector } from "@/redux/hooks";

import {
  ScrollProgress,
  useScrollProgress,
} from "@/components/animate/scroll-progress";

import { HomeFlashSale } from "../home-flash-sale";
import { HomePromoModal } from "../home-promo-modal";
import { HomeFeaturedCategories } from "../home-featured-categories";
import { Hero } from "../landing/hero";
import { Reveal } from "@/components/motion";
import {
  Blogs,
  Reviews,
  WhyUs,
  Services,
  ContactStrip,
  FeaturedProducts,
} from "../landing/sections";
import { orderTrendingProducts } from "../trending-order.mjs";

import {
  useGetBlogs,
  useGetCategories,
  useGetHomeSliders,
  useGetHomeFlashSale,
  useGetHomeBestSellers,
  useGetHomeTrendingProducts,
  useGetHomeCategoryProducts,
} from "@/api";

import { useGetPopupDialogData } from "@/api/popup-dialog";
import { HomeCategoryProduct } from "../home-category-product";

// ----------------------------------------------------------------------

// A section with nothing to show renders empty, and must not leave a gap
function Section({ children, className = "" }) {
  return <Reveal className={`empty:hidden ${className}`}>{children}</Reveal>;
}

export function HomeView() {
  const vendor = useAppSelector((state) => state.vendor.vendor);
  const [promoModalOpen, setPromoModalOpen] = useState(true);
  const pageProgress = useScrollProgress();

  // Each section loads by itself, so one slow request never holds the whole page
  const { sliders, isLoading: slidersLoading } = useGetHomeSliders();
  const { categories } = useGetCategories();
  const { bestSellers } = useGetHomeBestSellers();
  const { trendingProducts } = useGetHomeTrendingProducts();
  const { categoryProducts } = useGetHomeCategoryProducts();
  const { flashSale } = useGetHomeFlashSale();
  const { blogs } = useGetBlogs();
  const { popupDialogData } = useGetPopupDialogData();

  return (
    <>
      <HomePromoModal
        popupDialogData={popupDialogData}
        open={promoModalOpen}
        onClose={() => setPromoModalOpen(false)}
      />

      <ScrollProgress
        variant="linear"
        progress={pageProgress.scrollYProgress}
        sx={[(theme) => ({ position: "fixed", zIndex: theme.zIndex.appBar + 1 })]}
      />

      <div className="container mx-auto flex flex-col gap-14 px-2 pb-14 md:gap-24 md:pb-24 lg:px-4">
        <Hero sliders={sliders} isLoading={slidersLoading} />
        {/* <Section>
          <Services />
        </Section> */}
        {/* Hidden while no category is ticked "show in home" in the CMS */}
        <Section>
          <HomeFlashSale flashSale={flashSale} />
        </Section>
        <Section>
          <FeaturedProducts products={orderTrendingProducts(trendingProducts, bestSellers)} />
        </Section>
        {categories?.slice(0, 8).some((category) => category.show_in_home === true) && (
          <Section className="-my-8">
            <HomeFeaturedCategories categories={categories.slice(0, 8)} />
          </Section>
        )}
        <Section>
          <HomeCategoryProduct
            categories={categories}
            categoryProducts={categoryProducts}
          />
        </Section>
        <Section>
          <WhyUs />
        </Section>
        <Section>
          <Reviews />
        </Section>
        <Section>
          <Blogs blogs={blogs?.slice(0, 3)} />
        </Section>
        <Section>
          <ContactStrip />
        </Section>
        <span className="sr-only">{vendor?.vendor_name}</span>
      </div>
    </>
  );
}
