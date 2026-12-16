"use client";

import { usePathname } from "next/navigation";

import { paths } from "@/routes/paths";
import { RouterLink } from "@/routes/components";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setBrand, setCategory } from "@/redux/actions";

import { FacebookIcon, LinkedinIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/assets/icons";

import { Logo } from "@/components/logo";
import { Iconify } from "@/components/iconify";
import { whatsappLink } from "@/utils/whatsapp";

import { useGetBrands } from "@/api";
import { useGetSocialMediaData } from "@/api/social-media";

import { ColorBar, CategoryTicker, CropMarks, Wordmark } from "./footer-art";

// ----------------------------------------------------------------------

const SHOP = [
  ["Products", paths.product.root],
  ["Services", paths.service.root],
];

const COMPANY = [
  ["About", paths.about],
  ["Blogs", paths.blog.root],
  ["Contact", paths.contact],
];

const HELP = [
  ["Track Order", paths.trackOrder],
  ["FAQ", paths.faqs],
  ["Terms and condition", paths.terms],
  ["Privacy policy", paths.policy],
  ["Return and refund", paths.refund],
];

const SOCIAL_ICONS = {
  Facebook: <FacebookIcon />,
  Instagram: <InstagramIcon />,
  Linkedin: <LinkedinIcon />,
  TikTok: <TikTokIcon />,
  WhatsApp: <WhatsAppIcon />,
  YouTube: <Iconify icon="mdi:youtube" width={22} />,
  Threads: <Iconify icon="ri:threads-fill" width={22} />,
};

// Links saved without https:// would otherwise open as a page of this site
const absoluteUrl = (url = "") => (/^(https?:|mailto:|tel:)/i.test(url) ? url : `https://${url}`);

const linkClass = "inline-block break-words py-2.5 text-sm md:py-1 text-muted hover:translate-x-1 hover:text-ink";

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-sm font-bold uppercase tracking-widest text-ink">{title}</h2>
      <span aria-hidden="true" className="mt-2 block h-0.5 w-8 rounded-full bg-gradient-to-r from-primary to-accent" />
      <ul className="mt-4 space-y-1">
        {links.map(({ name, href, onClick }) => (
          <li key={name}>
            <RouterLink href={href} onClick={onClick} className={linkClass}>
              {name}
            </RouterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ----------------------------------------------------------------------

export function Footer({ className = "", layoutQuery = "md", pages, categories, ...other }) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const { vendor } = useAppSelector((state) => state.vendor);
  const { brands } = useGetBrands();
  const { socialMediaData } = useGetSocialMediaData();

  const address = vendor?.address;
  const phone = vendor?.contact_info;
  // The shop's own embed link; an address search while the CMS has none
  const mapSrc =
    vendor?.map_link || (address && `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`);
  // The Contact page already has a large map of its own
  const showMap = mapSrc && pathname !== paths.contact;

  const toLinks = (list) => list.map(([name, href]) => ({ name, href }));

  const columns = [
    { title: "Shop", links: toLinks(SHOP) },
    {
      title: "Company",
      links: [
        ...toLinks(COMPANY),
        ...(pages || [])
          .filter((page) => page.show_in_footer !== "0" && page.path)
          .map((page) => ({ name: page.title, href: page.path })),
      ],
    },
    { title: "Help", links: toLinks(HELP) },
    {
      title: "Categories",
      links: (categories || [])
        .filter((category) => category.show_in_home)
        .slice(0, 5)
        .map((category) => ({
          name: category.name,
          href: paths.product.root,
          onClick: () => dispatch(setCategory(category.category_id)),
        })),
    },
    {
      title: "Top Brands",
      links: (brands || []).slice(0, 5).map((brand) => ({
        name: brand.brand_name,
        href: paths.product.root,
        onClick: () => {
          dispatch(setBrand([brand.brand_id]));
          dispatch(setCategory(""));
        },
      })),
    },
  ].filter((column) => column.links.length);

  return (
    <footer
      className={`relative isolate overflow-hidden bg-surface pb-[calc(1.5rem+var(--layout-nav-mobile-bottom-height,0px))] text-ink ${className}`}
      {...other}
    >
      <CategoryTicker categories={categories} onSelect={(id) => dispatch(setCategory(id))} />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[32rem] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 -z-10 size-[28rem] rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              {/* <span className="inline-block rounded-2xl border border-line bg-white p-2.5 shadow-soft"> */}
              <Logo className="h-[45px] w-[200px] lg:h-24 lg:w-58" />
              {/* </span> */}
              {/* <p className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">{vendor?.vendor_name}</p> */}
            </div>

            <p className="mt-5 max-w-lg leading-relaxed text-muted">
              Nepal Shopping Bazar brings you a wide range of quality products at affordable
              prices. Discover your favorite items, enjoy a convenient online shopping
              experience, and get everything you need delivered right to your doorstep.
            </p>

            {address && (
              <div className="mt-6 flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary-ink">
                  <Iconify icon="solar:map-point-wave-bold-duotone" width={22} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">Visit us</p>
                  <p className="max-w-sm text-sm text-muted">{address}</p>
                </div>
              </div>
            )}
          </div>

          <div className="glass rounded-3xl p-6 md:p-8">
            {phone && (
              <>
                <p className="text-sm text-muted">Call / WhatsApp</p>
                <a
                  href={`tel:${phone}`}
                  className="text-gradient inline-block break-all font-display text-3xl font-extrabold md:text-4xl"
                >
                  {phone}
                </a>
              </>
            )}

            {vendor?.email && (
              <p className="mt-3 text-sm">
                <span className="block text-muted">Email</span>
                <a href={`mailto:${vendor.email}`} className="break-all font-semibold">{vendor.email}</a>
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello, I would like to ask about an order.", phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary hover:-translate-y-0.5 hover:brightness-110"
              >
                <Iconify icon="ic:baseline-whatsapp" width={20} />
                WhatsApp us
              </a>
              {address && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold hover:-translate-y-0.5 hover:bg-canvas"
                >
                  <Iconify icon="solar:routing-2-bold-duotone" width={20} />
                  Get directions
                </a>
              )}
            </div>

            {socialMediaData?.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-sm text-muted">Follow us</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {socialMediaData.map((social) => (
                    <a
                      key={social.id}
                      href={absoluteUrl(social.url)}
                      title={social.platform}
                      aria-label={social.platform}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:-translate-y-1 hover:border-primary [&>*]:!size-5"
                    >
                      {SOCIAL_ICONS[social.platform]}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 md:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
          {columns.map((column) => (
            <Column key={column.title} {...column} />
          ))}
        </div>

        {showMap && (
          <CropMarks className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-canvas shadow-soft">
              <iframe
                src={mapSrc}
                title={`Map showing ${vendor?.vendor_name || "our shop"}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-64 w-full border-0 dark:brightness-75 md:h-80"
              />
            </div>
          </CropMarks>
        )}

        <div className="mt-12">
          <Wordmark name={vendor?.vendor_name} />
        </div>

        <div className="mb-16 mt-6 flex flex-col items-center gap-4 border-t border-line pt-5 md:mb-0 md:flex-row md:justify-between md:pb-6">
          <p className="text-center text-sm text-muted">
            © {new Date().getFullYear()} {vendor?.vendor_name}. All rights reserved.
          </p>
          {/* <ColorBar /> */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold hover:border-primary md:mr-16"
          >
            Back to top
            <Iconify icon="solar:arrow-up-linear" width={16} className="group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
