import { notFound } from "next/navigation";

import { CONFIG } from "@/global-config";

import { StyleguideView } from "./styleguide-view";

export const metadata = { title: "Styleguide", robots: { index: false, follow: false } };

export default function Page() {
  if (!CONFIG.isDemo) notFound();

  return <StyleguideView />;
}
