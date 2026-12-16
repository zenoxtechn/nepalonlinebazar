
import "@/global.css";

import { Caveat, Inter, Plus_Jakarta_Sans } from "next/font/google";

import { CONFIG } from "@/global-config";

import { Snackbar } from "@/components/snackbar";
import { ProgressBar } from "@/components/progress-bar";
import { ScrollRestoration } from "@/components/scroll-restoration";
import { MotionLazy } from "@/components/animate/motion-lazy";

import { themeConfig, ThemeProvider } from "@/theme";

import { LocalizationProvider } from "@/locales";

import { StoreProvider } from "@/redux";

import { AuthLayout } from "@/auth/layouts";
import { MainLayout } from "@/layouts/main";

import { getVendorDetails } from "@/api";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export async function generateMetadata() {
  const defaultMetadata = {
    title: { template: "%s | ", default: "" },
    description: "",
    icons: { icon: "" },
  };

  try {
    const vendorDetails = await getVendorDetails();
    const vendorName = vendorDetails?.vendor_name || CONFIG.appName;
    defaultMetadata.title.default = vendorName;
    defaultMetadata.title.template = `%s | ${vendorName}`;
    defaultMetadata.icons.icon = vendorDetails?.logo
      ? `${vendorDetails.logo}`
      : "";
  } catch (error) {
    console.error(error);
  }

  return defaultMetadata;
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved theme before the first paint, so dark mode does not flash white */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=localStorage.getItem("${themeConfig.modeStorageKey}")||"${themeConfig.defaultMode}";if(m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        {/* Preconnects — only for above-the-fold critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://venturekartapi.walkershive.com.np"
          crossOrigin="anonymous"
        />


      </head>
      <body>
        <LocalizationProvider>
          <ThemeProvider
            defaultMode={themeConfig.defaultMode}
            modeStorageKey={themeConfig.modeStorageKey}
          >
            <MotionLazy>
              <StoreProvider>
                <Snackbar />
                <ProgressBar />
                <ScrollRestoration />
                <AuthLayout>
                  <MainLayout>{children}</MainLayout>
                </AuthLayout>
              </StoreProvider>
            </MotionLazy>
          </ThemeProvider>
        </LocalizationProvider>

      </body>
    </html>
  );
}
