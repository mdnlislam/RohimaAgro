import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import { FARM_NAME, FARM_TAGLINE, site } from "@/config/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const bangla = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${FARM_NAME} | কোয়েল খামার`,
    template: `%s | ${FARM_NAME}`,
  },
  description: FARM_TAGLINE,
  keywords: ["কোয়েলের ডিম", "কোয়েল খামার", "কোয়েলের বাচ্চা", "quail eggs Bangladesh", "quail farm"],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: FARM_NAME,
    title: `${FARM_NAME} | কোয়েল খামার`,
    description: FARM_TAGLINE,
    images: [{ url: "/images/hero-quail.jpg", width: 1400, height: 1114 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${bangla.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ChatWidget />
      </body>
    </html>
  );
}
