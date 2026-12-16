
"use client";


import { useGetBrands } from "@/api";
import { BrandList } from "../brand-list";
import { PageHero } from "@/components/page-hero";

export function BrandView() {
    const { brands } = useGetBrands();

    return (
        <div className="mx-auto w-full container px-4 sm:px-6 lg:px-8 mb-10">
            <PageHero eyebrow="Who we work with" title="Our Brands" description="Browse products by brand." />

            {/* Brand List */}
            <BrandList brands={brands} />
        </div>
    );
}