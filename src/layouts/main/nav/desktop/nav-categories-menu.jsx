"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

import { paths } from "@/routes/paths";
import { useRouter } from "@/routes/hooks";
import { useAppDispatch } from "@/redux/hooks";
import { setCategory, setBrand } from "@/redux/actions";

import { Iconify } from "@/components/iconify";

// ----------------------------------------------------------------------

function CategoryImage({ src, name, size }) {
  if (!src) {
    return (
      <span
        style={{ width: size, height: size }}
        className="flex shrink-0 items-center justify-center rounded-lg bg-canvas text-muted"
      >
        <Iconify icon="solar:box-bold-duotone" width={size * 0.5} />
      </span>
    );
  }

  return (
    <Image
      alt={name}
      src={src}
      width={size * 2}
      height={size * 2}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-lg object-cover"
    />
  );
}

// One "Categories" item in the navbar. Hover (or focus) opens a height-limited, scrollable panel
export function NavCategoriesMenu({ categories }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);

  const select = useCallback(
    (categoryId) => {
      dispatch(setCategory(categoryId));
      dispatch(setBrand([]));
      setOpen(false);
      router.push(paths.product.root);
    },
    [dispatch, router]
  );

  if (!categories?.length) return null;

  return (
    <li
      className="relative list-none"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="flex cursor-pointer items-center gap-1 text-sm font-medium text-ink"
      >
        <Iconify icon="iconamoon:category-light" width={18} />
        Categories
        <Iconify
          icon="eva:arrow-ios-downward-fill"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-[1300] -translate-x-1/2 pt-3">
          <div className="max-h-[70vh] w-[min(46rem,90vw)] overflow-y-auto overscroll-contain rounded-xl border border-line bg-surface p-4 shadow-soft">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3">
              {categories.map((category) => (
                <div key={category.category_id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => select(category.category_id)}
                    className="flex w-full items-center gap-3 rounded-lg p-1 text-left hover:bg-canvas"
                  >
                    <CategoryImage src={category.web_image} name={category.name} size={40} />
                    <span className="truncate text-sm font-bold text-ink">{category.name}</span>
                  </button>

                  {!!category.subCategories?.length && (
                    <ul className="mt-1 flex flex-col">
                      {category.subCategories.map((sub) => (
                        <li key={sub.category_id}>
                          <button
                            type="button"
                            onClick={() => select(sub.category_id)}
                            className="flex w-full items-center gap-2 rounded-lg py-1 pl-4 pr-1 text-left text-sm text-ink hover:bg-canvas"
                          >
                            <CategoryImage src={sub.web_image} name={sub.name} size={24} />
                            <span className="truncate">{sub.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </li>
  );
}
