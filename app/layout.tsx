import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import { business } from "@/lib/business-config";
import Analytics from "./analytics";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Ashutosh Trade | Housekeeping & Facility Supplies in Nepal", template: "%s" },
  description: "Explore housekeeping supplies, facility products, cleaning machinery and related product categories from Ashutosh Trade in Kathmandu, Nepal.",
  applicationName: "Ashutosh Trade",
  creator: "Ashutosh Trade",
  publisher: "Ashutosh Trade",
  openGraph: { siteName: "Ashutosh Trade", type: "website", locale: "en_NP" },
  icons: { icon: [{ url: "/logo-asts.jpg", type: "image/jpeg", sizes: "816x816" }], shortcut: "/logo-asts.jpg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { "@context":"https://schema.org", "@type":"LocalBusiness", name:business.name, url:siteUrl, image:`${siteUrl}/assets/ashutosh-trade-logo.png`, telephone:business.phone, email:business.email, address:{"@type":"PostalAddress",addressLocality:"Kathmandu",addressCountry:"NP"}, areaServed:"Nepal", description:"Supplier of housekeeping products, facility essentials, cleaning machinery and related consumables, equipment, accessories and spare parts." };
  const metaPixel = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '1505433024815751');fbq('track', 'PageView');`;
  return <html lang="en"><body>{children}<Analytics/><Script id="meta-pixel" strategy="afterInteractive">{metaPixel}</Script><noscript><img height="1" width="1" style={{display:"none"}} src="https://www.facebook.com/tr?id=1505433024815751&ev=PageView&noscript=1" alt=""/></noscript><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/></body></html>;
}
