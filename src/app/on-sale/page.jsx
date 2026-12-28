import { getAppName } from "@/api";
import { OnSaleView } from "@/sections/on-sale/on-sale-view";

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const { appName } = await getAppName();

  return {
    title: `${appName} | On Sale`,
    description: "Discounted products and current offers.",
  };
}

export default function OnSalePage() {
  return <OnSaleView />;
}
