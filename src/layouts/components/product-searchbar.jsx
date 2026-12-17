// import { useState, useCallback } from "react";
// import parse from "autosuggest-highlight/parse";
// import match from "autosuggest-highlight/match";
// import { useDebounce } from "minimal-shared/hooks";

// import {
//   useTheme,
//   textFieldClasses,
//   Avatar,
//   TextField,
//   Typography,
//   InputAdornment,
//   Link,
//   linkClasses,
//   Autocomplete,
//   autocompleteClasses,
//   Box,
// } from "@mui/material";

// import { CONFIG } from "@/global-config";

// import { paths } from "@/routes/paths";
// import { useRouter } from "@/routes/hooks";
// import { RouterLink } from "@/routes/components";

// import { varAlpha } from "minimal-shared/utils";

// import { Iconify } from "@/components/iconify";
// import { SearchNotFound } from "@/components/search-not-found";

// import { useGetProducts } from "@/api";

// export function ProductSearchbar({ sx }) {
//   const theme = useTheme();

//   const router = useRouter();

//   const [searchQuery, setSearchQuery] = useState("");

//   const [selectedItem, setSelectedItem] = useState(null);

//   const debouncedQuery = useDebounce(searchQuery);

//   // Build query params for API filtering - only fetch when there's a search query
//   const searchParams = debouncedQuery ? `name=${encodeURIComponent(debouncedQuery)}` : "";

//   const { products, isLoading } = useGetProducts(searchParams);

//   const handleSearchQuery = (event, newValue) => {
//     setSearchQuery(newValue);
//   };

//   const handleChange = useCallback(
//     (item) => {
//       setSelectedItem(item);

//       if (item) {
//         // Check if user selected "View all results" option
//         if (item.isViewAllOption) {
//           router.push(`${paths.product.root}?name=${encodeURIComponent(item.searchQuery)}`);
//         } else {
//           router.push(paths.product.details(item.slug));
//         }
//       }
//     },
//     [router]
//   );

//   const handleKeyDown = (event) => {
//     if (event.key === "Enter" && searchQuery.trim()) {
//       router.push(`${paths.product.root}?name=${encodeURIComponent(searchQuery.trim())}`);
//     }
//   };

//   // Custom filter that adds "View all results" option - no frontend filtering needed since API filters
//   const filterOptions = (options, state) => {
//     // Only show options when user has typed something
//     if (!state.inputValue.trim()) {
//       return [];
//     }

//     // Return all options from API (already filtered) and add "View all results" at the top
//     return [
//       {
//         isViewAllOption: true,
//         searchQuery: state.inputValue.trim(),
//         name: `${state.inputValue.trim()}`,
//         product_id: "view-all",
//       },
//       ...options,
//     ];
//   };

//   const paperStyles = {
//     width: { xs: 1, sm: 320, md: 500 },
//     borderRadius: 2,
//     boxShadow: theme.shadows[20],
//     border: `1px solid ${varAlpha(theme.vars.palette.grey["500Channel"], 0.12)}`,
//     [` .${autocompleteClasses.listbox}`]: {
//       [` .${autocompleteClasses.option}`]: {
//         p: 0,
//         borderRadius: 1,
//         mx: 1,
//         my: 0.5,
//         transition: "all 0.2s ease",
//         "&:hover": {
//           backgroundColor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
//         },
//         [` .${linkClasses.root}`]: {
//           p: 1.5,
//           gap: 2,
//           width: 1,
//           display: "flex",
//           alignItems: "center",
//         },
//       },
//     },
//   };

//   return (
//     <Autocomplete
//       autoHighlight
//       popupIcon={null}
//       loading={isLoading}
//       options={products}
//       value={selectedItem}
//       filterOptions={filterOptions}
//       onChange={(event, newValue) => handleChange(newValue)}
//       onInputChange={handleSearchQuery}
//       onKeyDown={handleKeyDown}
//       getOptionLabel={(option) => option.name || ""}
//       noOptionsText={<SearchNotFound query={debouncedQuery} />}
//       isOptionEqualToValue={(option, value) => option.product_id === value.product_id}
//       slotProps={{ paper: { sx: paperStyles } }}
//       sx={[
//         {
//           [`& .${textFieldClasses.input}`]: {
//             typography: "body1",
//             py: 1.5,
//           },
//           width: { xs: 1, sm: 320, md: 500 },
//           borderRadius: 3,
//           bgcolor: varAlpha(theme.vars.palette.grey["500Channel"], 0.06),
//           border: `2px solid transparent`,
//           transition: theme.transitions.create(["background-color", "border-color", "box-shadow"], {
//             easing: theme.transitions.easing.easeInOut,
//             duration: theme.transitions.duration.shorter,
//           }),
//           "&:hover": {
//             bgcolor: varAlpha(theme.vars.palette.grey["500Channel"], 0.1),
//           },
//         },
//         ...(Array.isArray(sx) ? sx : [sx]),
//       ]}
//       renderInput={(params) => (
//         <TextField
//           {...params}
//           placeholder="Search for products..."
//           slotProps={{
//             input: {
//               ...params.InputProps,
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Box
//                     sx={{
//                       ml: 1,
//                       p: 0.75,
//                       borderRadius: 1.5,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.1),
//                       color: "primary.main",
//                     }}
//                   >
//                     <Iconify icon="eva:search-fill" width={20} />
//                   </Box>
//                 </InputAdornment>
//               ),
//               endAdornment: (
//                 <>
//                   {isLoading ? (
//                     <Iconify
//                       icon="svg-spinners:8-dots-rotate"
//                       sx={{ mr: -3, color: "primary.main" }}
//                     />
//                   ) : null}
//                   {params.InputProps.endAdornment}
//                 </>
//               ),
//             },
//           }}
//         />
//       )}
//       renderOption={(props, product, { inputValue }) => {
//         // Handle "View all results" option
//         if (product.isViewAllOption) {
//           return (
//             <li {...props} key="view-all">
//               <Link
//                 component={RouterLink}
//                 href={`${paths.product.root}?name=${encodeURIComponent(product.searchQuery)}`}
//                 color="inherit"
//                 underline="none"
//               >
//                 <Box
//                   sx={{
//                     p: 0.75,
//                     borderRadius: 1.5,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.1),
//                     color: "primary.main",
//                   }}
//                 >
//                   <Iconify icon="eva:search-fill" width={24} />
//                 </Box>
//                 <Typography
//                   sx={{
//                     typography: "body2",
//                     fontWeight: "fontWeightSemiBold",
//                     color: "primary.main",
//                   }}
//                 >
//                   {product.name}
//                 </Typography>
//               </Link>
//             </li>
//           );
//         }

//         const matches = match(product.name, inputValue);
//         const parts = parse(product.name, matches);

//         return (
//           <li {...props} key={product.product_id}>
//             <Link
//               component={RouterLink}
//               href={paths.product.details(product.slug)}
//               color="inherit"
//               underline="none"
//             >
//               <Avatar
//                 key={product.product_id}
//                 alt={product.name}
//                 src={`${product.featured_image}`}
//                 variant="rounded"
//                 sx={{
//                   width: 48,
//                   height: 48,
//                   flexShrink: 0,
//                   borderRadius: 1,
//                 }}
//               />

//               <div key={inputValue}>
//                 {parts.map((part, index) => (
//                   <Typography
//                     key={index}
//                     component="span"
//                     color={part.highlight ? "primary" : "textPrimary"}
//                     sx={{
//                       typography: "body2",
//                       fontWeight: part.highlight
//                         ? "fontWeightSemiBold"
//                         : "fontWeightMedium",
//                     }}
//                   >
//                     {part.text}
//                   </Typography>
//                 ))}
//               </div>
//             </Link>
//           </li>
//         );
//       }}
//     />
//   );
// }
"use client";

// Header search: a button that opens a panel with the field, suggestions and results

import { useState, useRef, useEffect, useId } from "react";
import parse from "autosuggest-highlight/parse";
import match from "autosuggest-highlight/match";
import { useDebounce } from "minimal-shared/hooks";

import { paths } from "@/routes/paths";
import { useRouter, usePathname } from "@/routes/hooks";
import { RouterLink } from "@/routes/components";

import { Iconify } from "@/components/iconify";

import { useGetProducts } from "@/api";
import { fCurrency } from "@/utils/format-number";
import { getProductPricing } from "@/utils/product-pricing";

// ----------------------------------------------------------------------

const MAX_RESULTS = 5;

const QUICK_LINKS = [
  { label: "Services", href: paths.service.root, icon: "solar:widget-5-bold-duotone" },
];

const imageOf = (product) => {
  const src = product.featured_image;
  if (!src) return "/assets/placeholder.png";
  return src.startsWith("http") ? src : `${process.env.NEXT_PUBLIC_API_URL}/${src.replace(/^\/+/, "")}`;
};

export function ProductSearchbar({ className = "" }) {
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();
  const inputRef = useRef(null);
  const buttonRef = useRef(null);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  // -1 means nothing is picked, so Enter searches for what was typed
  const [active, setActive] = useState(-1);

  const text = query.trim();
  const debounced = useDebounce(text);
  const { products, isLoading } = useGetProducts(debounced ? `name=${encodeURIComponent(debounced)}` : "");

  // Results for the previous letters are never shown as results for these ones
  const searching = isLoading || text !== debounced;
  const results = searching ? [] : (products || []).slice(0, MAX_RESULTS);
  const resultsHref = `${paths.product.root}?name=${encodeURIComponent(text)}`;

  const options = [
    ...results.map((product) => ({ key: product.product_id, href: paths.product.details(product.slug), product })),
    ...(text && results.length ? [{ key: "all", href: resultsHref }] : []),
  ];

  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  useEffect(close, [pathname]);

  // "/" jumps to the search from anywhere on the page
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // The field exists only while the panel is open
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const go = (href) => {
    close();
    router.push(href);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (!options.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current) => (current < 0 && step < 0 ? options.length - 1 : (current + step + options.length) % options.length));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (options[active]) go(options[active].href);
      else if (text) go(resultsHref);
    } else if (event.key === "Escape") {
      close();
      buttonRef.current?.focus();
    }
  };

  const optionProps = (index) => ({
    id: `${listId}-${index}`,
    role: "option",
    "aria-selected": index === active,
    tabIndex: -1,
    onMouseEnter: () => setActive(index),
    onClick: close,
  });

  return (
    <div
      className={`relative ${className}`}
      // Closes when focus leaves the button and its panel
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label="Search products"
        aria-expanded={open}
        title="Search ( / )"
        // Keeps focus where it is, so this click only toggles
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex lg:size-11 size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/80 text-ink hover:-translate-y-0.5 hover:border-primary"
      >
        <Iconify icon="eva:search-fill" width={22} />
      </button>

      {open && (
        <div
          // Keeps the cursor in the field while the rest of the panel is clicked
          onMouseDown={(event) => event.target.tagName !== "INPUT" && event.preventDefault()}
          className="rise fixed inset-x-4 top-[72px] z-[1300] overflow-hidden sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[27rem] rounded-3xl border border-line bg-surface text-left shadow-2xl [animation-duration:0.2s]"
        >
          <div className="px-3 pt-3">
            <div className="flex h-12 items-center gap-2 rounded-full border border-line bg-canvas pl-4 pr-1.5 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Iconify icon="eva:search-fill" className="h-5 w-5 shrink-0 text-muted" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-label="Search products"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
                autoComplete="off"
                value={query}
                placeholder="Search products"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(-1);
                }}
                onKeyDown={onKeyDown}
                className="w-full min-w-0 flex-1 border-none bg-transparent text-sm text-ink outline-none ring-0 placeholder:text-muted"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setQuery("");
                    setActive(-1);
                    inputRef.current?.focus();
                  }}
                  className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-canvas hover:text-ink"
                >
                  <Iconify icon="solar:close-circle-bold" width={18} />
                </button>
              ) : null}
            </div>
          </div>

          <p className="px-5 pb-1 pt-4 text-xs font-bold uppercase tracking-widest text-muted" aria-live="polite">
            {!text ? "Suggested products" : searching ? "Searching…" : results.length ? "Products" : "No matches"}
          </p>

          {searching && (
            <ul aria-hidden="true" className="space-y-1 px-2 pb-3">
              {[0, 1, 2].map((row) => (
                <li key={row} className="flex items-center gap-3 p-2">
                  <span className="size-14 shrink-0 animate-pulse rounded-2xl bg-line" />
                  <span className="flex-1 space-y-2">
                    <span className="block h-3 w-3/4 animate-pulse rounded bg-line" />
                    <span className="block h-3 w-1/4 animate-pulse rounded bg-line" />
                  </span>
                </li>
              ))}
            </ul>
          )}

          <ul id={listId} role="listbox" aria-label="Products" className="max-h-[min(24rem,55vh)] overflow-y-auto px-2 pb-2">
            {options.map((option, index) => (
              <li key={option.key} role="presentation">
                {option.product ? (
                  <RouterLink
                    href={option.href}
                    {...optionProps(index)}
                    className={`group flex items-center gap-3 rounded-2xl p-2 ${index === active ? "bg-primary/10" : ""}`}
                  >
                    <img
                      src={imageOf(option.product)}
                      alt=""
                      className="size-14 shrink-0 rounded-2xl border border-line bg-canvas object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {parse(option.product.name, match(option.product.name, text, { insideWords: true })).map(
                          (part, i) => (
                            <span key={i} className={part.highlight ? "text-primary-ink underline decoration-accent decoration-2 underline-offset-2" : ""}>
                              {part.text}
                            </span>
                          )
                        )}
                      </span>
                      <span className="block text-sm font-bold text-primary-ink">
                        {fCurrency(getProductPricing(option.product).finalPrice)}
                      </span>
                    </span>
                    <Iconify
                      icon="solar:arrow-right-linear"
                      width={18}
                      className={`shrink-0 text-muted ${index === active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`}
                    />
                  </RouterLink>
                ) : (
                  <RouterLink
                    href={option.href}
                    {...optionProps(index)}
                    className={`mt-1 flex items-center justify-center gap-2 rounded-2xl border border-line p-3 text-sm font-semibold text-primary-ink ${index === active ? "bg-primary/10" : ""}`}
                  >
                    See all results for “{text}”
                    <Iconify icon="solar:arrow-right-linear" width={16} />
                  </RouterLink>
                )}
              </li>
            ))}
          </ul>

          {!searching && !results.length && (
            <p className="px-5 pb-4 text-sm text-muted">
              {text
                ? `No products match “${text}” yet. Try a different word.`
                : "Products will appear here."}
            </p>
          )}

          <div className="grid grid-cols-3 gap-2 border-t border-line bg-canvas p-3">
            {QUICK_LINKS.map((link) => (
              <RouterLink
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface px-2 py-3 text-center text-xs font-semibold text-ink hover:-translate-y-0.5 hover:border-primary"
              >
                <Iconify icon={link.icon} width={22} className="text-primary-ink" />
                {link.label}
              </RouterLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
