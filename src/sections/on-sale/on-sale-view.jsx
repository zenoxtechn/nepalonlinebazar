"use client";

import useSWR from "swr";

import { endpoints } from "@/api/endpoints";
import { fetcher } from "@/lib/axios-server";
import { paths } from "@/routes/paths";
import { getProductPricing } from "@/utils/product-pricing";

import { Button, EmptyState, SectionHeading } from "@/components/ui";
import { ProductList } from "@/sections/product/product-list";

// ----------------------------------------------------------------------

// The API has no "discounted only" filter, so every page is read and filtered here
async function getAllProducts() {
  const products = [];

  for (let page = 1; ; page += 1) {
    const response = await fetcher(`${endpoints.product.list}?per_page=100&page=${page}`);
    products.push(...(response?.data?.data || []));
    if (!response?.data?.pagination?.has_more_pages) return products;
  }
}

// Best discount on the product or any variant that can be ordered; 0 means not on sale
function bestDiscount(product) {
  const variants = product.variants?.filter((variant) => variant.is_active !== false) ?? [];
  const options = variants.length ? variants : [undefined];

  return Math.max(
    ...options.map((variant) => {
      const { hasDiscount, discountAmount, originalPrice } = getProductPricing(product, variant);
      return hasDiscount ? discountAmount / originalPrice : 0;
    })
  );
}

export function OnSaleView() {
  const { data, error, isLoading, mutate } = useSWR("on-sale-products", getAllProducts);

  const products = (data || [])
    .map((product) => ({ product, discount: bestDiscount(product) }))
    .filter(({ discount }) => discount > 0)
    .sort((a, b) => b.discount - a.discount)
    .map(({ product }) => product);

  const renderContent = () => {
    if (error && !data) {
      return (
        <EmptyState
          title="Couldn't load the offers"
          description="Please check your connection and try again."
          action={<Button onClick={() => mutate()}>Try again</Button>}
        />
      );
    }

    if (!isLoading && !products.length) {
      return (
        <EmptyState
          title="No offers right now"
          description="Discounted products will appear here. Have a look at the full range in the meantime."
          action={<Button href={paths.product.root}>Browse products</Button>}
        />
      );
    }

    return <ProductList products={products} loading={isLoading} />;
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <SectionHeading
        eyebrow="Save more"
        title="On Sale"
        description="Every discounted product, biggest savings first."
      />
      {renderContent()}
    </div>
  );
}
