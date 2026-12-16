import { getAppName } from '@/api';
import { ContactView } from '@/sections/contact/view';

export async function generateMetadata() {
    const { appName } = await getAppName();

    return {
        metadataBase: new URL("https://glowon.com.np"),
        title: `${appName} | Contact Us`,
        description:
            "Shop online in Nepal for electronics, fashion, home essentials and more. Great prices, secure payment and fast delivery.",
        keywords: [
            "online shopping Nepal",
            "buy online",
            "buy products",
            "ecommerce Nepal",
            appName,
        ],
        authors: [{ name: appName }],
        creator: appName,
        publisher: appName,
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
        robots: {
            index: true,
            follow: true,
            nocache: false,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        // icons: {
        //     icon: "/api/favicon.ico",
        // },
        alternates: {
            canonical: "/",
            languages: {
                "en-US": "/",
            },
        },
        verification: {
            google: "your-google-site-verification-code",
            // yandex: "your-yandex-verification-code",
            // bing: "your-bing-verification-code",
        },
        category: "ecommerce",
        openGraph: {
            title: `${appName}`,
            description:
                "Shop online in Nepal for electronics, fashion, home essentials and more. Great prices, secure payment and fast delivery.",
            url: "/",
            siteName: appName,
            images: [
                {
                    url: "/og-image.png",
                    width: 1200,
                    height: 630,
                    alt: "Ecommerce App Preview",
                },
            ],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: `${appName}`,
            description: "Shop online for all kinds of products.",
            images: ["/og-image.png"],
            creator: "@your-twitter-handle",
            site: "@your-twitter-handle",
        },
    };
}
export default function Page() {
    return (
        <>
            <ContactView />
        </>
    );
}
