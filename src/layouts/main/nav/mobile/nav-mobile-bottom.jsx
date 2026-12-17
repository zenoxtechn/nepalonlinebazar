// // import { forwardRef } from "react";
// // import { mergeClasses, isActiveLink } from "minimal-shared/utils";

// // import { styled, Container, ButtonBase } from "@mui/material";

// // import { RouterLink } from "@/routes/components";
// // import { paths } from "@/routes/paths";
// // import { usePathname } from "@/routes/hooks";

// // import { useAppSelector } from "@/redux/hooks";

// // import { Iconify } from "@/components/iconify";
// // import { navItemStyles, navSectionClasses } from "@/components/nav-section";

// // import { mobileBottomNavData } from "../../../nav-config-mobile-bottom";

// // export function NavMobileBottom({ sx }) {
// //   return (
// //     <NavMobileBottomContainer maxWidth="xl" sx={sx}>
// //       {mobileBottomNavData.map((nav) => (
// //         <NavItem key={nav.title} nav={nav} />
// //       ))}
// //     </NavMobileBottomContainer>
// //   );
// // }

// // const NavItem = forwardRef(({ nav }, ref) => {
// //   const { path, icon, title, ...other } = nav;

// //   const { isLogin } = useAppSelector((state) => state.auth);

// //   const pathname = usePathname();

// //   const isActive = isActiveLink(pathname, path, false);

// //   const ownerState = { active: isActive };

// //   const baseProps = {
// //     component: RouterLink,
// //     href: path,
// //   };

// //   if (path === paths.profile.root && !isLogin) {
// //     return null;
// //   }

// //   return (
// //     <ItemRoot
// //       ref={ref}
// //       aria-label={title}
// //       {...ownerState}
// //       {...baseProps}
// //       className={mergeClasses(
// //         [navSectionClasses.item.root, "mobile-bottom-nav"],
// //         {
// //           [navSectionClasses.state.active]: isActive,
// //         }
// //       )}
// //       {...other}
// //     >
// //       <ItemIcon {...ownerState}> {icon}</ItemIcon>
// //       <ItemTitle {...ownerState}>{title}</ItemTitle>
// //     </ItemRoot>
// //   );
// // });

// // const shouldForwardProp = (prop) =>
// //   !["active", "disabled", "variant", "sx"].includes(prop);

// // const ItemRoot = styled(ButtonBase, { shouldForwardProp })(({ theme }) => {
// //   // Use vendor primary color if available, otherwise fall back to theme primary
// //   const activeColor = 'var(--vendor-primary-color, ' + theme.vars.palette.primary.main + ')';

// //   const activeStyles = {
// //     color: activeColor,
// //   };

// //   return {
// //     display: "flex",
// //     flexDirection: "column",
// //     alignItems: "center",
// //     justifyContent: "center",
// //     gap: 3,
// //     height: 70,
// //     width: "100%",
// //     padding: theme.spacing(1.5),
// //     color: theme.vars.palette.text.secondary,

// //     variants: [{ props: { active: true }, style: activeStyles }],
// //   };
// // });

// // const ItemTitle = styled("span", { shouldForwardProp })(({ theme }) => ({
// //   ...navItemStyles.title(theme),
// //   ...theme.typography.body2,
// //   fontWeight: theme.typography.fontWeightMedium,
// //   variants: [
// //     {
// //       props: { active: true },
// //       style: { fontWeight: theme.typography.fontWeightSemiBold },
// //     },
// //   ],
// // }));

// // const ItemIcon = styled("span", { shouldForwardProp })(({ theme }) => ({
// //   ...navItemStyles.icon,
// //   transition: "transform 0.2s ease",
// //   "& svg": {
// //     transition: "all 0.2s ease",
// //   },
// // }));

// // const NavMobileBottomContainer = styled(Container)(({ theme }) => ({
// //   display: "flex",
// //   justifyContent: "space-around",
// //   alignItems: "center",
// //   height: "var(--layout-nav-mobile-bottom-height)",
// //   width: "100%",
// //   position: "fixed",
// //   bottom: 0,
// //   left: 0,
// //   backgroundColor: theme.palette.background.paper,
// //   backdropFilter: "blur(10px)",
// //   boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.08)",
// //   borderTop: `1px solid ${theme.palette.divider}`,
// //   zIndex: theme.zIndex.appBar,

// //   [theme.breakpoints.up("md")]: {
// //     display: "none",
// //   },
// // }));

// import { forwardRef } from "react";
// import { mergeClasses, isActiveLink } from "minimal-shared/utils";

// import { RouterLink } from "@/routes/components";
// import { paths } from "@/routes/paths";
// import { usePathname } from "@/routes/hooks";

// import { useAppSelector } from "@/redux/hooks";

// import { navSectionClasses } from "@/components/nav-section";

// import { mobileBottomNavData } from "../../../nav-config-mobile-bottom";

// // ----------------------------------------------------------------------

// export function NavMobileBottom({ className }) {
//   return (
//     <nav
//       className={[
//         // Layout
//         "flex justify-center items-center w-[97%] mx-auto rounded-full",
//         "h-[var(--layout-nav-mobile-bottom-height)]",
//         // Position
//         "fixed bottom-2 inset-x-0 z-[1100]",
//         // Visuals
//         "",
//         "backdrop-blur-[10px]",
//         "shadow-[0_-4px_20px_rgba(0,0,0,0.08)]",
//         "",
//         // Hide on md+
//         "md:hidden",
//         className,
//       ]
//         .filter(Boolean)
//         .join(" ")}
//     >
//       {mobileBottomNavData.map((nav) => (
//         <NavItem key={nav.title} nav={nav} />
//       ))}
//     </nav>
//   );
// }

// // ----------------------------------------------------------------------

// const NavItem = forwardRef(({ nav }, ref) => {
//   const { path, icon, title, ...other } = nav;

//   const { isLogin } = useAppSelector((state) => state.auth);
//   const pathname = usePathname();
//   const isActive = isActiveLink(pathname, path, false);

//   if (path === paths.profile.root && !isLogin) {
//     return null;
//   }

//   return (
//     <RouterLink
//       ref={ref}
//       href={path}
//       aria-label={title}
//       className={mergeClasses(
//         [
//           navSectionClasses.item.root,
//           "mobile-bottom-nav",
//           // Layout
//           "flex flex-col items-center justify-center gap-[3px]",
//           "lg:h-[70px] h-[60px] w-full lg:p-[12px] p-[3px]",
//           // Typography & transition
//           "text-sm no-underline outline-none",
//           "transition-colors duration-200",
//           // Default colour
//           !isActive && "text-[var(--text-secondary)]",
//           // Active colour
//           isActive &&
//           "text-primary-ink",
//         ],
//         {
//           [navSectionClasses.state.active]: isActive,
//         }
//       )}
//       {...other}
//     >
//       {/* Icon slot */}
//       <span
//         className={[
//           "inline-flex items-center justify-center flex-shrink-0 lg:w-6 lg:h-6 w-5 h-5",
//           "transition-transform duration-200",
//           "[&_svg]:transition-all [&_svg]:duration-200",
//         ].join(" ")}
//       >
//         {icon}
//       </span>

//       {/* Title slot */}
//       <span
//         className={[
//           "truncate text-[0.75rem] leading-snug",
//           isActive ? "font-semibold" : "font-medium",
//         ].join(" ")}
//       >
//         {title}
//       </span>
//     </RouterLink>
//   );
// });

"use client";

import { useEffect, useState } from "react";
import { mergeClasses, isActiveLink } from "minimal-shared/utils";

import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";
import { usePathname } from "@/routes/hooks";

import { useAppSelector } from "@/redux/hooks";

import { navSectionClasses } from "@/components/nav-section";

import { mobileBottomNavData } from "../../../nav-config-mobile-bottom";

// ----------------------------------------------------------------------

export function NavMobileBottom({ className }) {
  const { isLogin } = useAppSelector((state) => state.auth);
  const pathname = usePathname();
  const [tapped, setTapped] = useState(null);

  // Filter first, so the pill's width and position match the visible tabs
  const items = mobileBottomNavData.filter((nav) => isLogin || nav.path !== paths.profile.root);

  const routeIndex = items.findIndex((nav) => isActiveLink(pathname, nav.path, false));
  // Move the pill as soon as a tab is tapped, without waiting for the page
  const activeIndex = tapped ?? routeIndex;

  useEffect(() => {
    setTapped(null);
  }, [pathname]);

  return (
    <nav
      className={mergeClasses([
        "fixed bottom-2 inset-x-0 mx-auto w-[97%] z-[1100] md:hidden",
        "h-[var(--layout-nav-mobile-bottom-height)] p-1 rounded-full",
        // Glass
        "bg-white/40 backdrop-blur-2xl backdrop-saturate-[1.8]",
        "border border-white/60",
        "shadow-[0_8px_32px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.7)]",
        className,
      ])}
    >
      <div className="relative flex h-full">
        {/* Sliding glass pill */}
        {activeIndex >= 0 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-black/[0.07] border border-white/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none"
            style={{
              width: `${100 / items.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        )}

        {items.map((nav, index) => (
          <NavItem
            key={nav.title}
            nav={nav}
            isActive={index === activeIndex}
            onClick={() => setTapped(index)}
          />
        ))}
      </div>
    </nav>
  );
}

// ----------------------------------------------------------------------

function NavItem({ nav, isActive, onClick }) {
  const { path, icon, title, ...other } = nav;

  return (
    <RouterLink
      href={path}
      aria-label={title}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
      className={mergeClasses(
        [
          navSectionClasses.item.root,
          "mobile-bottom-nav",
          "relative z-10 flex flex-1 min-w-0 h-full flex-col items-center justify-center gap-[2px]",
          "no-underline outline-none select-none rounded-full",
          "transition-all duration-200 active:scale-90",
          isActive ? "text-primary-ink" : "text-[var(--text-secondary)]",
        ],
        { [navSectionClasses.state.active]: isActive }
      )}
      {...other}
    >
      <span
        className={mergeClasses([
          "inline-flex items-center justify-center w-5 h-5 shrink-0 transition-transform duration-300",
          isActive && "scale-110",
        ])}
      >
        {icon}
      </span>
      <span
        className={mergeClasses([
          "max-w-full truncate text-[0.75rem] leading-snug",
          isActive ? "font-semibold" : "font-medium",
        ])}
      >
        {title}
      </span>
    </RouterLink>
  );
}