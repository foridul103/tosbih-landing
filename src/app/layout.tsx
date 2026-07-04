import type { Metadata } from "next";
import { Poppins, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tasbih - Strengthen Your Daily Dhikr | Premium Islamic Mobile App",
  description: "A beautiful, premium, and minimal Islamic Tasbih app to help you remember Allah every day. Ad-free, offline-first, private, and supports English & Bangla.",
  keywords: ["tasbih app", "dhikr app", "tasbeeh counter", "islamic app", "daily dhikr", "offline tasbih", "bangla tasbih", "ad-free tasbih"],
  authors: [{ name: "Tasbih App Team" }],
  metadataBase: new URL("https://tasbihapp.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tasbih - Strengthen Your Daily Dhikr",
    description: "A beautiful, premium, and minimal Islamic Tasbih app to help you remember Allah every day. Ad-free, offline-first, and private.",
    url: "https://tasbihapp.com",
    siteName: "Tasbih",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tasbih App - Strengthen Your Daily Dhikr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tasbih - Strengthen Your Daily Dhikr",
    description: "A beautiful, premium, and minimal Islamic Tasbih app to help you remember Allah every day.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Tasbih",
    "operatingSystem": "Android, iOS",
    "applicationCategory": "LifestyleApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "ratingValue": "4.9",
    "reviewCount": "12500",
    "description": "A beautiful, premium, and minimal Islamic Tasbih app to help you remember Allah every day. Ad-free, offline-first, private, and supports English & Bangla.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "12500"
    }
  };

  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${poppins.variable} ${hindSiliguri.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
