import { getAppName } from "@/api";
import { RefundPolicyView } from "@/sections/policy/refund-policy-view";

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const { appName } = await getAppName();

  return {
    title: `${appName} | Return and Refund Policy`,
    description: `Returns, replacements, cancellations and refunds at ${appName}.`,
    alternates: { canonical: "/refund-policy" },
  };
}

export default function RefundPolicyPage() {
  return <RefundPolicyView />;
}
