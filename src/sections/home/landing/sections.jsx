"use client";

import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Phone, Star } from "lucide-react";

import { paths } from "@/routes/paths";
import { RouterLink } from "@/routes/components";
import { useAppSelector } from "@/redux/hooks";
import { useGetHomeStats, useGetHomeTestimonial } from "@/api";
import { useShopStats } from "@/api/shop-stats";
import { useGetServiceData } from "@/api/service";
import { whatsappLink } from "@/utils/whatsapp";
import { fDate } from "@/utils/format-time";
import { htmlToPlainText } from "@/utils/html-text";

import { Button, Card, SectionHeading, Skeleton } from "@/components/ui";
import { Counter, Reveal, Stagger, StaggerItem, Tilt, useMotionTier } from "@/components/motion";

import { ProductItem } from "@/sections/product/product-item";
import { Iconify } from "@/components/iconify";
import { useGetAboutData } from "@/api/about";
import { getFeatureStyle } from "@/sections/about-us/about-features";

// ----------------------------------------------------------------------

const seeAll = (href, label) => (
  <Button href={href} variant="outline">
    {label}
    <ArrowRight size={16} aria-hidden="true" />
  </Button>
);

export function Services() {
  const { serviceData, isLoading } = useGetServiceData();

  if (!isLoading && !serviceData.length) return null;

  return (
    <section>
      <SectionHeading eyebrow="What we do" title="Our services" action={seeAll(paths.service.root, "All services")} />
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-40" />)}
        </div>
      ) : (
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceData.slice(0, 6).map((service) => (
            <StaggerItem key={service.slug}>
              <RouterLink href={paths.service.details(service.slug)} className="group block h-full">
                <Card className="h-full group-hover:-translate-y-1">
                  <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
                  <p className="mt-2 line-clamp-3 text-muted">{htmlToPlainText(service.short_description)}</p>
                  <ArrowRight size={20} aria-hidden="true" className="mt-4 text-primary-ink transition-transform group-hover:translate-x-1" />
                </Card>
              </RouterLink>
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </section>
  );
}

export function FeaturedProducts({ products }) {
  if (!products?.length) return null;

  return (
    <section>
      <SectionHeading eyebrow="Popular now" title="Featured products" action={seeAll(paths.product.root, "Shop all")} />
      <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <StaggerItem key={product.product_id}>
            <Tilt className="h-full">
              <ProductItem product={product} detailsHref={paths.product.details(product.slug)} />
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export function WhyUs() {
  const { aboutData } = useGetAboutData();
  const { stats: shopStats } = useShopStats();
  const { stats: sampleStats } = useGetHomeStats();

  const reasons = (aboutData?.why_choose_us || []).filter((item) => item.is_active !== 0);
  // CMS counters, else real shop numbers, else the demo samples
  const stats = shopStats.length ? shopStats : sampleStats;

  if (!reasons.length && !stats.length) return null;

  return (
    <section>
      {reasons.length > 0 && <SectionHeading center eyebrow="Why us" title="Why Choose Us" />}
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((item, index) => (
          <StaggerItem key={item.id}>
            <Card className="group h-full hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-on-primary group-hover:rotate-6">
                <Iconify icon={getFeatureStyle(item.icon, index).solarIcon} width={24} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{htmlToPlainText(item.description || "")}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      {stats.length > 0 && (
        <Reveal className={`glass mt-6 grid grid-cols-2 gap-6 rounded-3xl p-6 text-center ${stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-extrabold text-ink md:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      )}
    </section>
  );
}

// Shown in place of a photo when a review has none
const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((word) => word[0].toUpperCase()).join("");

export function Reviews() {
  const { testimonials } = useGetHomeTestimonial();
  const tier = useMotionTier();
  const [plugins] = useState(() => [Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnFocusIn: true })]);
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" }, tier === "off" ? [] : plugins);

  if (!testimonials.length) return null;

  const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink";

  return (
    <section>
      <SectionHeading
        eyebrow="Kind words"
        title="Customer reviews"
        action={
          <div className="flex gap-2">
            <button type="button" aria-label="Previous review" className={arrow} onClick={() => api?.scrollPrev()}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" aria-label="Next review" className={arrow} onClick={() => api?.scrollNext()}>
              <ChevronRight size={20} />
            </button>
          </div>
        }
      />
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-4 flex py-2">
          {testimonials.map((review) => (
            <div key={review.id} className="min-w-0 shrink-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3">
              <Card className="flex h-full flex-col">
                <div role="img" aria-label={`${review.rating || 5} out of 5 stars`} className="flex gap-0.5 text-accent">
                  {Array.from({ length: review.rating || 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="mt-3 flex-1 text-ink">{htmlToPlainText(String(review.comment ?? ""))}</p>
                <div className="mt-4 flex items-center gap-3">
                  {review.image ? (
                    <img src={review.image} alt="" loading="lazy" className="size-11 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display font-bold text-primary-ink">
                      {initials(review.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-display font-bold text-ink">{review.name}</p>
                    <p className="text-sm text-muted">{review.designation}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Blogs({ blogs }) {
  if (!blogs?.length) return null;

  return (
    <section>
      <SectionHeading eyebrow="From our blog" title="Ideas and updates" action={seeAll(paths.blog.root, "All articles")} />
      <Stagger className="grid gap-4 md:grid-cols-3 md:gap-5">
        {blogs.map((blog) => (
          <StaggerItem key={blog.id}>
            <RouterLink href={paths.blog.details(blog.slug)} className="group block h-full">
              <Card className="flex h-full flex-col p-3 group-hover:-translate-y-1 md:p-3">
                <div className="overflow-hidden rounded-2xl">
                  <img src={blog.featured_image} alt="" loading="lazy" className="hover-zoom aspect-[16/10] w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                  <p className="text-sm text-muted">{fDate(blog.created_at)}</p>
                  <h3 className="mt-1 line-clamp-2 font-display text-lg font-bold text-ink">{blog.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{htmlToPlainText(blog.description)}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary-ink">
                    Read article
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            </RouterLink>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export function ContactStrip() {
  const { vendor } = useAppSelector((state) => state.vendor);

  return (
    <Card className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-ink">Need help with an order?</h2>
        <p className="mt-1 text-muted">
          {[vendor?.address, vendor?.contact_info].filter(Boolean).join(" · ")}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={paths.contact}>
          <Phone size={18} aria-hidden="true" />
          Contact us
        </Button>
        <a
          href={whatsappLink("Hello, I would like to ask about an order.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-ink hover:bg-surface"
        >
          <MessageCircle size={18} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </Card>
  );
}
