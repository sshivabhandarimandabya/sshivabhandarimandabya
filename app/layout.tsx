import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Manrope,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { siteDescription, siteUrl } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const pageTitle =
  "Shiva Bhandari — IT Support Specialist in Melbourne, Australia";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | Shiva Bhandari",
  },
  description: siteDescription,
  applicationName: "Shiva Bhandari — Personal Portfolio",
  authors: [{ name: "Shiva Bhandari" }],
  creator: "Shiva Bhandari",
  publisher: "Shiva Bhandari",
  keywords: [
    "Shiva Bhandari",
    "IT Support Specialist",
    "IT Support Melbourne",
    "IT Infrastructure",
    "Microsoft 365",
    "Active Directory",
    "Microsoft Azure",
    "Azure AD",
    "Hyper-V",
    "Networking",
    "ServiceNow",
    "Jira Service Management",
    "End-user support",
    "Melbourne IT",
    "Australia IT Support",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: "Shiva Bhandari",
    title: pageTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#08090C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AU"
      className={`${bricolage.variable} ${manrope.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <SmoothScroll>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Preloader />
          <CustomCursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
