import { useRef, useCallback, useEffect } from "react";
import { useBoolean } from "minimal-shared/hooks";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  resetCart,
  changeActiveStep,
  removeCartItem,
  changeItemQuantity,
  addToWishlist,
} from "@/redux/actions";

import { useRouter } from "@/routes/hooks";
import { RouterLink } from "@/routes/components";

import { Iconify } from "@/components/iconify";
import { EmptyContent } from "@/components/empty-content";
import { toast } from "@/components/snackbar";
import { ConfirmDialog } from "@/components/custom-dialog";

import { CartSummary } from "./cart-summary";
import { CartProductList } from "./cart-product-list";

import {
  removeProductFromCart,
  updateProductInCart,
  clearCartData,
  addProductToWishlist,
} from "@/api";
import { paths } from "@/routes/paths";
import { fCurrency } from "@/utils/format-number";
import { getItemIds } from "@/utils/item-display";
import { getErrorMessage } from "@/utils/error-message";

// ----------------------------------------------------------------------

export function CartOverview() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const confirmDialog = useBoolean(false);

  const { isLoading, items, totalItems, total } = useAppSelector((state) => state.cart);
  const { isLogin } = useAppSelector((state) => state.auth);

  const isCartEmpty = !items.length;

  const handleProceedToAddress = () => {
    if (!isLogin) {
      router.push(paths.checkout);
      return;
    }
    dispatch(changeActiveStep(1));
  };

  const handleDeleteCartItem = useCallback(
    async (id) => {
      try {
        if (isLogin) await removeProductFromCart(id);
        dispatch(removeCartItem(id));
        toast.success("Product removed from cart!");
      } catch {
        toast.error("Couldn't remove product! Try again.");
      }
    },
    [isLogin, dispatch]
  );

  // Quantity changes show at once; the server hears about the last one after a short pause
  const quantityTimers = useRef({});
  const confirmedQuantity = useRef({});
  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(
    () => () => Object.values(quantityTimers.current).forEach(clearTimeout),
    []
  );

  const handleChangeCartItemQuantity = useCallback(
    (id, quantity) => {
      const next = Number(quantity);

      if (!(id in confirmedQuantity.current)) {
        const current = itemsRef.current.find((item) => item.cart_id === id);
        confirmedQuantity.current[id] = Number(current?.quantity) || 1;
      }

      dispatch(changeItemQuantity({ cartId: id, quantity: next }));

      if (!isLogin) {
        delete confirmedQuantity.current[id];
        return;
      }

      clearTimeout(quantityTimers.current[id]);
      quantityTimers.current[id] = setTimeout(async () => {
        const previous = confirmedQuantity.current[id];
        delete confirmedQuantity.current[id];
        try {
          await updateProductInCart({ cartId: id, quantity: next });
        } catch (error) {
          dispatch(changeItemQuantity({ cartId: id, quantity: previous }));
          toast.error(getErrorMessage(error, "Couldn't update quantity! Try again."));
        }
      }, 400);
    },
    [isLogin, dispatch]
  );

  const handleMoveToWishlist = useCallback(async (row) => {
    if (!isLogin) {
      toast.error("Please log in to move items to wishlist.");
      return;
    }

    const { productId, variantId } = getItemIds(row);
    const cartId = row.cart_id || row.id;

    if (!productId) {
      toast.error("Unable to identify product. Try again.");
      return;
    }
    if (!cartId) {
      toast.error("Unable to identify cart item. Try again.");
      return;
    }

    const newProduct = {
      product_id: productId,
      ...(variantId && { variant_id: variantId }),
    };

    try {
      const response = await addProductToWishlist(newProduct);
      await removeProductFromCart(cartId);
      dispatch(addToWishlist(response[0]));
      dispatch(removeCartItem(cartId));
      toast.success("Product moved to wishlist!");
    } catch (error) {
      toast.error(error?.message || "Couldn't move to wishlist! Try again.");
    }
  }, [isLogin, dispatch]);

  const handleClearCart = async () => {
    try {
      if (isLogin) await clearCartData();
      dispatch(resetCart());
      confirmDialog.onFalse();
      toast.success("Cart cleared sucessfully!");
    } catch {
      toast.error("Couldn't clear cart! Try again.");
    }
  };

  const renderLoading = () => (
    <div className="h-[340px] flex items-center justify-center">
      <div className="w-full max-w-[320px]">
        <div className="h-1 w-full bg-line rounded overflow-hidden">
          <div className="h-full bg-primary animate-[loading_1.5s_ease-in-out_infinite] rounded" />
        </div>
      </div>
    </div>
  );

  const renderEmpty = () => (
    <EmptyContent
      title="Cart is empty!"
      description="Look like you have no items in your shopping cart."
      imgUrl="/assets/icons/empty/ic-cart.svg"
      className="h-[50px]"
    />
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-4 pb-24 md:grid-cols-12 md:pb-0">
        {/* Left: Cart items — 8/12 cols */}
        <div className="md:col-span-8">
          <div className="bg-surface rounded-xl shadow-md mb-2 py-3">
            {/* Card Header */}
            <div className="flex items-center justify-between p-2">
              <p className="font-display text-lg font-bold text-ink">
                Shopping cart{" "}
                <span className="text-sm font-medium text-muted">
                  · {totalItems} {totalItems === 1 ? "item" : "items"}
                </span>
              </p>

              {!isCartEmpty && (
                <button
                  onClick={confirmDialog.onTrue}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 dark:text-red-300 bg-red-500/10 hover:bg-red-500/10 transition-colors"
                >
                  <Iconify icon="solar:trash-bin-trash-bold" className="w-4 h-4" />
                  Clear
                </button>
              )}
            </div>

            {/* Card Body */}
            {isLoading ? (
              renderLoading()
            ) : isCartEmpty ? (
              renderEmpty()
            ) : (
              <CartProductList
                items={items}
                onDeleteCartItem={handleDeleteCartItem}
                onChangeItemQuantity={handleChangeCartItemQuantity}
                onMoveToWishlist={handleMoveToWishlist}
              />
            )}
          </div>

          {/* Continue Shopping */}
          <RouterLink
            href={paths.product.root}
            className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors"
          >
            <Iconify icon="eva:arrow-ios-back-fill" className="w-4 h-4" />
            Continue shopping
          </RouterLink>
        </div>

        {/* Right: Summary — 4/12 cols */}
        <div className="md:col-span-4 flex flex-col gap-3 md:sticky md:top-28 md:self-start">
          <CartSummary />

          <button
            type="submit"
            disabled={isCartEmpty}
            onClick={handleProceedToAddress}
            className="hidden w-full cursor-pointer rounded-xl bg-primary py-3 text-sm font-semibold text-on-primary transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 md:block"
          >
            Proceed to checkout
          </button>

          <p className="hidden items-center justify-center gap-1.5 text-xs text-muted md:flex">
            <Iconify icon="solar:shield-check-bold" width={14} />
            Secure checkout. Pay by cash on delivery or online.
          </p>
        </div>
      </div>

      {/* Phones: total and checkout stay in reach above the bottom nav */}
      {!isCartEmpty && !isLoading && (
        <div className="fixed inset-x-0 bottom-[var(--layout-nav-mobile-bottom-height,70px)] z-40 border-t border-line bg-surface/95 py-3 pl-4 pr-20 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur md:hidden">
          <div className="flex items-center gap-4">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted">Total</p>
              <p className="font-display text-lg font-extrabold text-ink">{fCurrency(total)}</p>
            </div>
            <button
              type="button"
              onClick={handleProceedToAddress}
              className="flex-1 cursor-pointer rounded-xl bg-primary py-3 text-sm font-semibold text-on-primary"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmDialog.value}
        onClose={confirmDialog.onFalse}
        title="Clear Cart"
        content={<>Are you sure you want to clear the cart?</>}
        action={
          <button
            onClick={handleClearCart}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
            Clear
          </button>
        }
      />
    </>
  );
}