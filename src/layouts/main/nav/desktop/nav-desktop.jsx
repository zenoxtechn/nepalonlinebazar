// import { Nav, NavUl } from "../components";
// import { NavList, NavCategoryList } from "./nav-desktop-list";

// import { CategoryPopover } from "../../../components/category-popover";

// // ----------------------------------------------------------------------

// export function NavDesktop({
//   categories,
//   mainNavData,
//   secondaryNavData,
//   sx,
//   ...other
// }) {
//   return (
//     <Nav
//       sx={[
//         () => ({
//           /* Put styles */
//           alignItems: "center",
//           justifyContent: "space-between",
//         }),
//         ...(Array.isArray(sx) ? sx : [sx]),
//       ]}
//       {...other}
//     >
//       <CategoryPopover categories={categories} />

//       <NavUl
//         sx={{
//           gap: 5,
//           height: 1,
//           flexDirection: "row",
//           alignItems: "center",
//         }}
//       >
//         {mainNavData.map((list) => (
//           <NavList key={list.title} data={list} />
//         ))}

//         {categories?.map((category) => (
//           <NavCategoryList key={category.category_id} category={category} />
//         ))}
//       </NavUl>

//       <NavUl
//         sx={{
//           gap: 5,
//           height: 1,
//           flexDirection: "row",
//           alignItems: "center",
//         }}
//       >
//         {secondaryNavData.map((list) => (
//           <NavList key={list.title} data={list} />
//         ))}
//       </NavUl>
//     </Nav>
//   );
// }
import { Nav, NavUl } from "../components";
import { NavList } from "./nav-desktop-list";
import { NavCategoriesMenu } from "./nav-categories-menu";

import { CategoryPopover } from "../../../components/category-popover";
import Link from "next/link";
import { paths } from "@/routes/paths";

// ----------------------------------------------------------------------

// Hidden only when show_in_navbar is explicitly off (false, 0, "false", "0"); missing means shown
const inNavbar = (item) => ![false, 0, "false", "0"].includes(item?.show_in_navbar);

export function NavDesktop({
  categories,
  mainNavData,
  secondaryNavData,
  className,
  ...other
}) {
  return (
    <Nav
      className={[
        // !important overrides any default flex-col the Nav component may apply
        "flex !flex-row items-center justify-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...other}
    >
      {/* <CategoryPopover categories={categories} /> */}

      {/* gap: 5 (5×8=40px), height: 1 (100%), flex-row, items-center */}
      <div className="flex items-center gap-1">
      <NavUl className="!flex !flex-row h-full items-center gap-0 xl:gap-4">
        {mainNavData.map((list) => (
          <NavList key={list.title} data={list} />
        ))}

        <NavCategoriesMenu categories={categories?.filter(inNavbar)} />
      </NavUl>

      {/* Same layout as the main NavUl */}
      <NavUl className="!flex !flex-row h-full items-center !justify-center gap-1">
        {secondaryNavData?.filter(inNavbar).map((list) => (
          <NavList key={list.title} data={list} />
        ))}
        <NavList data={{ title: "Contact", path: paths.contact }} />
      </NavUl>
      </div>

    </Nav>
  );
}