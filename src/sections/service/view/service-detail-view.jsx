"use client";

import { htmlToPlainText, normalizeSpaces } from "@/utils/html-text";
import { Lightbox, useLightBox } from "@/components/lightbox";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { useState } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useGetServiceDetail, useGetServiceData } from "@/api/service";

import { Iconify } from "@/components/iconify";
import { Markdown } from "@/components/markdown";
import { EmptyContent } from "@/components/empty-content";

import { ServiceInquiryForm } from "../service-inquiry-form";
import { paths } from "@/routes/paths";
import { RouterLink } from "@/routes/components";

// ---------------- ICON MAP ----------------
const FA_TO_SOLAR_ICON_MAP = {
  "fa-star": "solar:star-bold-duotone",
  "fa-lightbulb": "solar:lightbulb-bolt-bold-duotone",
  "fa-headset": "solar:headphones-round-sound-bold-duotone",
  "fa-users-cog": "solar:users-group-rounded-bold-duotone",
  "fa-shield": "solar:shield-check-bold-duotone",
  "fa-rocket": "solar:rocket-bold-duotone",
  "fa-cog": "solar:settings-bold-duotone",
  "fa-check": "solar:verified-check-bold-duotone",
  "fa-heart": "solar:heart-bold-duotone",
  "fa-clock": "solar:clock-circle-bold-duotone",
  "fa-truck": "solar:delivery-bold-duotone",
  "fa-dollar-sign": "solar:tag-price-bold-duotone",
  "fa-box": "solar:box-bold-duotone",
  "fa-shopping-cart": "solar:cart-bold-duotone",
  "fa-credit-card": "solar:card-bold-duotone",
  "fa-globe": "solar:global-bold-duotone",
  "fa-phone": "solar:phone-bold-duotone",
  "fa-envelope": "solar:letter-bold-duotone",
};

const getSolarIcon = (icon) =>
  FA_TO_SOLAR_ICON_MAP[icon] || (/^https?:/.test(icon) ? "" : icon?.replace(/^(mdi )?mdi-/, "mdi:")) || "solar:star-bold-duotone";

const SERVICE_COLORS = ["primary", "info", "success", "warning", "secondary", "error"];

function SkeletonBox({ className }) {
  return <div className={`animate-pulse bg-line rounded ${className}`} />;
}

function ServiceGallery({ images, title, color }) {
  const slides = images.map((src) => ({ src }));
  const lightbox = useLightBox(slides);
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState(null);
  const many = images.length > 1;

  return (
    <div className="rounded-3xl border border-line bg-surface p-3 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.25)]">
      <div className="group relative overflow-hidden rounded-2xl bg-primary">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={700}
          rewind={many}
          navigation={many}
          autoplay={many ? { delay: 4500, pauseOnMouseEnter: true } : false}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActive(instance.activeIndex)}
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-navigation-size": "18px",
          }}
          className="[&_.swiper-button-next]:rounded-full [&_.swiper-button-next]:bg-black/35 [&_.swiper-button-next]:p-2.5 [&_.swiper-button-next]:backdrop-blur [&_.swiper-button-prev]:rounded-full [&_.swiper-button-prev]:bg-black/35 [&_.swiper-button-prev]:p-2.5 [&_.swiper-button-prev]:backdrop-blur"
        >
          {images.map((src, index) => (
            <SwiperSlide key={src}>
              <button
                type="button"
                onClick={() => lightbox.onOpen(src)}
                aria-label={`View ${title} image ${index + 1}`}
                className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
              >
                {/* Blurred copy fills the frame so the whole photo can show */}
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                />
                <img
                  src={src}
                  alt={`${title} sample ${index + 1}`}
                  loading="lazy"
                  className="relative h-full w-full object-contain transition duration-700 group-hover:scale-[1.04]"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        <span className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <Iconify icon="solar:gallery-wide-bold-duotone" width={14} />
          {active + 1} / {images.length}
        </span>
      </div>

      {many && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-0.5">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => swiper?.slideTo(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={active === index}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl transition ${
                active === index ? "opacity-100" : "opacity-50 hover:opacity-100"
              }`}
              style={
                active === index ? { boxShadow: `0 0 0 2px ${color}` } : undefined
              }
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <Lightbox
        index={lightbox.selected}
        slides={slides}
        open={lightbox.open}
        close={lightbox.onClose}
        onGetCurrentIndex={(index) => lightbox.setSelected(index)}
      />
    </div>
  );
}

export function ServiceDetailView({ slug }) {
  const { vendor } = useAppSelector((state) => state.vendor);

  const primaryColor = "var(--primary)";
  const secondaryColor = "var(--secondary)";

  const { serviceDetail, isLoading, error } = useGetServiceDetail(slug);
  const { serviceData } = useGetServiceData();

  const relatedServices = (serviceData || [])
    .filter((s) => s.slug !== slug)
    .slice(0, 3)
    .map((s, i) => ({
      ...s,
      color: SERVICE_COLORS[i % SERVICE_COLORS.length],
    }));

  if (isLoading) {
    return (
      <div>
        <div className="py-20 bg-canvas">
          <div className="max-w-6xl mx-auto px-4 space-y-3">
            <SkeletonBox className="h-6 w-32" />
            <SkeletonBox className="h-10 w-2/3" />
            <SkeletonBox className="h-4 w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !serviceDetail) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <EmptyContent
          title="Service Not Found"
          description="The service you're looking for isn't available."
          action={
            <RouterLink
              href={paths.service.root}
              className="mt-4 inline-flex items-center gap-2 text-primary-ink"
            >
              <Iconify icon="solar:arrow-left-bold" />
              Back to Services
            </RouterLink>
          }
        />
      </div>
    );
  }

  const { title, short_description, description, icon } = serviceDetail;
  const gallery = serviceDetail.gallery?.filter(Boolean) ?? [];

  return (
    <main className="w-full">
      {/* HERO */}
      <section
        className="relative py-20 text-white overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
        }}
      >
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#fff1_1px,transparent_1px),linear-gradient(90deg,#fff1_1px,transparent_1px)] bg-[40px_40px]" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <RouterLink
            href={paths.service.root}
            className="inline-flex items-center gap-2 mb-6 opacity-90"
          >
            <Iconify icon="solar:arrow-left-bold" />
            Back to Services
          </RouterLink>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                Our Service
              </span>

              <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>

              <p className="opacity-90 max-w-xl">{htmlToPlainText(short_description)}</p>
            </div>

            <div className="md:col-span-4">
              <div className="p-6 rounded-xl bg-white/10 border border-white/20 text-center backdrop-blur">
                <Iconify icon={getSolarIcon(icon)} width={60} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-12 gap-10">
        {/* LEFT */}
        <div className="md:col-span-8 space-y-10">
          <div>
            <h2 className="text-xl font-bold mb-4">About This Service</h2>
            <div className="text-muted leading-relaxed">
              <Markdown>{normalizeSpaces(description)}</Markdown>
            </div>
          </div>

          {/* CTA */}
          <div
            className="p-6 rounded-xl border flex flex-col sm:flex-row justify-between items-center gap-4"
            style={{
              background: `color-mix(in srgb, ${primaryColor} 6%, transparent)`,
              borderColor: `color-mix(in srgb, ${primaryColor} 25%, transparent)`,
            }}
          >
            <div>
              <h3 className="font-semibold">Ready to get started?</h3>
              <p className="text-sm text-muted">
                Experience this service today
              </p>
            </div>

            <RouterLink
              href={paths.category}
              className="px-6 py-3 rounded-lg text-white font-semibold"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              }}
            >
              Start Shopping
            </RouterLink>
          </div>

          {/* FORM */}
          <div>
            <h3 className="text-lg font-bold mb-4">Have Any Questions?</h3>
            <ServiceInquiryForm serviceTitle={title} serviceSlug={slug} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="md:col-span-4 min-w-0">
          <div className="sticky top-24 space-y-5">
            {gallery.length > 0 && (
              <ServiceGallery
                images={gallery}
                title={title}
                color={primaryColor}
              />
            )}

            <div
              className="p-5 rounded-xl text-white"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              }}
            >
              <Iconify icon="solar:chat-round-call-bold-duotone" width={40} />
              <h4 className="font-bold mt-2">Need Help?</h4>
              <p className="text-sm opacity-90 mt-1">
                Our support team is here to help
              </p>

              <button className="mt-4 w-full bg-surface text-ink py-2 rounded-lg font-semibold">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-16 bg-canvas">
        <div className="max-w-6xl mx-auto px-4 space-y-6">
          <h3 className="text-xl font-bold">Related Services</h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedServices.map((item) => (
              <RouterLink
                key={item.slug}
                href={paths.service.details(item.slug)}
                className="p-5 bg-surface border rounded-xl hover:-translate-y-1 transition block"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-lg mb-3"
                  style={{ background: `${item.color}20` }}
                >
                  <Iconify icon={getSolarIcon(item.icon)} width={20} />
                </div>

                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm text-muted line-clamp-2 mt-1">
                  {htmlToPlainText(item.short_description)}
                </p>
              </RouterLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
