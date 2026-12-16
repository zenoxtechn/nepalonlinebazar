
"use client";


import { useGetCategories } from "@/api";
import { CategoryList } from "../category-list";
import { PageHero } from "@/components/page-hero";

export function CategoryView() {
  const { categories } = useGetCategories();

  return (
    <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-8 mb-10">
      <PageHero eyebrow="Find what you need" title="Shop by Category" description="Pick a category to see its products." />

      {/* Category List */}
      <CategoryList categories={categories} />
    </div>
  );
}