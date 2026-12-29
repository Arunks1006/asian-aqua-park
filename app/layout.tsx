import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { NavigationSkeleton } from "@/components/NavigationSkeleton";
import { CLOUDINARY_ORIGIN, shareImageUrl } from "@/lib/cloudinary";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // "./" means each page names its own address, without filters such as ?cat=kent
  ...(SITE_URL && { metadataBase: new URL(SITE_URL), alternates: { canonical: "./" } }),
  title: {
    default: "Asian Aqua Park | Water Purification & Industrial RO Systems",
    template: "%s | Asian Aqua Park",
  },
  description:
    "Established in 2003, Asian Aqua Park delivers domestic & commercial RO purifiers, Industrial RO plants (100–20,000 LPH), Water Softeners, Heat Pumps, Kangen Water® ionizers, and ETP/STP plants across Tamil Nadu.",
  keywords: [
    "Asian Aqua Park",
    "RO Water Purifier Coimbatore",
    "RO Water Purifier Tirupur",
    "Industrial RO Plant",
    "Kent RO Coimbatore",
    "Kelvin SS Water Dispenser",
    "Water Softener Tamil Nadu",
    "ETP STP Plant",
    "Kangen Water Distributor",
    "Heat Pump Racold AO Smith",
  ],
  openGraph: {
    title: "Asian Aqua Park | Pure Water Engineering Since 2003",
    description:
      "Over 22 years & 10,000+ installations. Domestic & Commercial RO, Industrial RO (100–20,000 LPH), Softeners, Heat Pumps, Kangen Water® & ETP/STP.",
    type: "website",
    locale: "en_IN",
    siteName: "Asian Aqua Park",
    images: [{ url: shareImageUrl("/images/home/hero-domestic-ro.jpg"), width: 1152, height: 864, alt: "Asian Aqua Park water purifier" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#16343b] selection:bg-[#d9f0f0] selection:text-[#16343b]">
        <link rel="preconnect" href={CLOUDINARY_ORIGIN} />
        {children}
        <Suspense fallback={null}>
          <NavigationSkeleton />
        </Suspense>
      </body>
    </html>
  );
}
