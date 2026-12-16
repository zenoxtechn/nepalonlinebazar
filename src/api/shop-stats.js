"use client";

import { useGetAboutData } from "./about";
import { useGetCategories, useGetBrands } from "./product";

// ----------------------------------------------------------------------

// Headline numbers. The CMS counters win; with none, use real counts from the shop itself.
export const useShopStats = () => {
  const { aboutData } = useGetAboutData();
  const { categories } = useGetCategories();
  const { brands } = useGetBrands();

  const cms = (aboutData?.counters || []).filter((item) => item.is_active !== 0);

  if (cms.length) {
    return {
      stats: cms.map((item) => ({
        icon: item.icon,
        label: item.title,
        value: Number(item.count) || 0,
        suffix: item.symbol || "",
      })),
    };
  }

  const subCategories = categories.reduce(
    (total, category) => total + (Array.isArray(category.subCategories) ? category.subCategories.length : 0),
    0
  );

  return {
    stats: [
      { icon: "solar:widget-5-bold-duotone", label: "Product categories", value: categories.length, suffix: "" },
      { icon: "solar:layers-minimalistic-bold-duotone", label: "Sub-categories", value: subCategories, suffix: "" },
      { icon: "solar:tag-price-bold-duotone", label: "Brands", value: brands.length, suffix: "" },
    ].filter((stat) => stat.value > 0),
  };
};
