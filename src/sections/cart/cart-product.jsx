import { memo } from "react";

import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";

import { fCurrency } from "@/utils/format-number";
import { getItemNames, fixImageUrl } from "@/utils/item-display";
import { getCartItemPricing } from "@/utils/product-pricing";

import { Iconify } from "@/components/iconify";
import { NumberInput } from "@/components/number-input";

// ----------------------------------------------------------------------

function CartProductComponent({
  row,
  canMoveToWishlist,
  priority = false,
  onDeleteCartItem,
  onChangeItemQuantity,
  onMoveToWishlist,
}) {
  const {
    cart_id,
    slug,
    featured_image,
    item_image,
    quantity,
    is_flash_sale,
    flash_sale_remaining_qty,
  } = row;

  const { productName, variantName } = getItemNames(row);
  const productSlug = slug || row.product?.slug || row.itemable?.product?.slug;

  const productImage = fixImageUrl(item_image || featured_image);

  const pricing = getCartItemPricing(row);
  const lineTotal = pricing.getLineTotal(quantity);
  // An automatic discount beats the flash price when lower; badges follow the winner
  const isFlashSale = Boolean(is_flash_sale) && !pricing.isAutomatic;
  const flashSaleRemaining = Number(flash_sale_remaining_qty) || 0;

  return (
    <li className="flex gap-3 rounded-2xl border border-line bg-surface p-3 transition-shadow hover:shadow-soft sm:gap-5 sm:p-4">
      {/* Image */}
      <RouterLink
        href={paths.product.details(productSlug)}
        className="relative block size-24 shrink-0 overflow-hidden rounded-xl bg-canvas sm:size-32"
      >
        <img
          src={productImage || undefined}
          alt={productName}
          title={productName}
          width={128}
          height={128}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
        {pricing.hasDiscount && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
            {pricing.isAutomatic && pricing.activeDiscount?.type === "fixed"
              ? "SALE"
              : `-${Math.round(pricing.discountPercentage || 0)}%`}
          </span>
        )}
      </RouterLink>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2>
              <RouterLink
                href={paths.product.details(productSlug)}
                className="line-clamp-2 text-sm font-semibold text-ink no-underline hover:underline sm:text-base"
              >
                {productName}
              </RouterLink>
            </h2>

            {variantName && (
              <p className="mt-0.5 text-xs text-muted">
                Variant: <span className="font-medium text-ink">{variantName}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onDeleteCartItem(cart_id)}
            aria-label={`Remove ${productName} from cart`}
            title="Remove"
            className="-mr-1 -mt-1 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-red-500/10 hover:text-red-600"
          >
            <Iconify icon="solar:trash-bin-trash-bold" width={20} />
          </button>
        </div>

        {(pricing.isAutomatic || isFlashSale) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {pricing.isAutomatic && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5 text-[11px] font-medium text-green-700 dark:text-green-300">
                <Iconify icon="solar:tag-price-bold" width={14} />
                {pricing.activeDiscount?.type === "fixed"
                  ? `${fCurrency(pricing.activeDiscount.value)} off`
                  : `${pricing.discountPercentage}% off`}
              </span>
            )}
            {isFlashSale && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:text-red-300">
                <Iconify icon="solar:fire-bold" width={14} />
                Flash sale
                {flashSaleRemaining > 0 && ` · ${flashSaleRemaining} left`}
              </span>
            )}
          </div>
        )}

        {/* Unit price */}
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className={`font-semibold ${pricing.hasDiscount ? "text-red-600 dark:text-red-300" : "text-ink"}`}>
            {fCurrency(pricing.finalPrice)}
          </span>
          {pricing.hasDiscount && (
            <span className="text-xs text-muted line-through">{fCurrency(pricing.originalPrice)}</span>
          )}
          <span className="text-xs text-muted">each</span>
        </p>

        {/* Quantity, wishlist and line total */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-3">
          <div className="flex items-center gap-3">
            <div className="w-[120px]">
              <NumberInput
                hideDivider
                value={Number(quantity)}
                onChange={(event, next) => onChangeItemQuantity(cart_id, next)}
                min={1}
              />
            </div>

            {canMoveToWishlist && (
              <button
                type="button"
                onClick={() => onMoveToWishlist(row)}
                className="flex cursor-pointer items-center gap-1 text-xs font-medium text-muted transition hover:text-primary-ink"
              >
                <Iconify icon="solar:heart-linear" width={16} />
                <span className="hidden sm:inline">Save for later</span>
              </button>
            )}
          </div>

          <div className="text-right">
            {pricing.hasDiscount && pricing.discountAmount > 0 && (
              <p className="text-[11px] font-semibold text-green-600 dark:text-green-300">
                You save {fCurrency(pricing.discountAmount * Number(quantity))}
              </p>
            )}
            <p className="font-display text-base font-extrabold text-ink sm:text-lg">{fCurrency(lineTotal)}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

// Rows only re-render when their own data changes, so editing one item leaves the rest alone
export const CartProduct = memo(CartProductComponent);
