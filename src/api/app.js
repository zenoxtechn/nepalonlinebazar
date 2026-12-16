"use client";

import useSWR from "swr";

import { endpoints } from "./endpoints";

import { fetcher } from "@/lib/axios-server";

// A page is hidden from the nav only when show_on_nav is explicitly off (false, 0, "inactive", ...)
const isShownOnNav = (value) => {
  if (value === undefined || value === null) return true;
  return !["false", "0", "inactive", "no", "off"].includes(String(value).trim().toLowerCase());
};

export const useGetPages = () => {
  const { data, error, isLoading } = useSWR(endpoints.app.getPages, fetcher);

  const pages = (data?.data || []).filter((page) => isShownOnNav(page.show_on_nav)).map(({ slug, ...rest }) => ({
    ...rest,
    path: `/${slug}`,
  }));

  return {
    pages: pages,
    error,
    isLoading,
  };
};
