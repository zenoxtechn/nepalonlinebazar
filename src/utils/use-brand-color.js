import { useAppSelector } from "@/redux/hooks";

// The shop's colour from the CMS, with a fallback while it loads
export function useBrandColor() {
  return useAppSelector((state) => state.vendor.vendor?.primary_color) || "#2563eb";
}
