import { TrackOrderView } from "@/sections/track-order/track-order-view";

// ----------------------------------------------------------------------

export const metadata = {
  title: "Track Order",
  description: "Check the status of your order.",
};

export default function Page() {
  return <TrackOrderView />;
}
