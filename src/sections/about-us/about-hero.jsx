"use client";

import { useAppSelector } from "@/redux/hooks";
import { CONFIG } from "@/global-config";
import { useGetAboutData } from "@/api/about";
import { Markdown } from "@/components/markdown";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export function AboutHero() {
  const { vendor } = useAppSelector((state) => state.vendor);
  const appName = vendor?.vendor_name || CONFIG.appName;
  const { aboutData } = useGetAboutData();
  const { title, subtitle, description } = aboutData || {};

  return (
    <PageHero
      eyebrow={subtitle || "Online Shopping for Everyone"}
      title={title || "About Us"}
      description={
        <Markdown>
          {description ||
            `${appName} brings you quality products across every category, delivered to your door.`}
        </Markdown>
      }
    />
  );
}
