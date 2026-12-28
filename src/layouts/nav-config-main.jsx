import { paths } from "@/routes/paths";

import { Iconify } from "@/components/iconify";

// ----------------------------------------------------------------------

export const mainNavData = [
  {
    title: "Home",
    path: paths.home,
    icon: <Iconify width={22} icon="solar:home-2-bold-duotone" />,
  },
  {
    title: "About",
    path: paths.about,
    icon: <Iconify width={22} icon="solar:home-2-bold-duotone" />,
  },
  {
    title: "Products",
    path: paths.product.root,
    icon: <Iconify width={22} icon="solar:tag-price-bold-duotone" />,
  },
  {
    title: "On Sale",
    path: paths.onSale,
    icon: <Iconify width={22} icon="solar:tag-price-bold-duotone" />,
  },
  {
    title: "Brands",
    path: paths.brand,
    icon: <Iconify width={22} icon="solar:home-2-bold-duotone" />,
  },
];
