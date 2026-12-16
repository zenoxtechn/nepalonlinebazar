"use client";
import { useMemo } from "react";

import { useAppSelector } from "@/redux/hooks";
import { selectAuthState, selectWishlistState } from "@/redux/selectors";
import { getItemIds } from "@/utils/item-display";

import { CartProduct } from "./cart-product";

export function CartProductList({
  items,
  onDeleteCartItem,
  onChangeItemQuantity,
  onMoveToWishlist,
}) {
  const { isLogin } = useAppSelector(selectAuthState);
  const { items: wishlistItems } = useAppSelector(selectWishlistState);

  // One lookup for the whole list instead of every row scanning the wishlist
  const wishlisted = useMemo(
    () => new Set((wishlistItems || []).map((item) => `${item.product_id}:${item.variant_id ?? ""}`)),
    [wishlistItems]
  );

  return (
    <ul className="flex flex-col gap-3 px-2 pb-2 md:px-3">
      {items.map((row, index) => (
        <CartProduct
          key={row.cart_id ?? index}
          row={row}
          priority={index < 3}
          canMoveToWishlist={
            isLogin && !wishlisted.has(`${getItemIds(row).productId}:${getItemIds(row).variantId ?? ""}`)
          }
          onDeleteCartItem={onDeleteCartItem}
          onChangeItemQuantity={onChangeItemQuantity}
          onMoveToWishlist={onMoveToWishlist}
        />
      ))}
    </ul>
  );
}
