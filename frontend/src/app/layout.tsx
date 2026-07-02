import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Advanced SEO Metadata Configuration
export const metadata: Metadata = {
  title: "Muhammed Salih KM | Custom Software & ERP Developer",
  description: "Expert Full Stack Developer specializing in highly scalable Custom Software, E-Commerce platforms, and ERP solutions optimized for modern businesses.",
  keywords: ["Software Developer", "Custom Software", "ERP", "Ecommerce", "School Software", "Full Stack Developer", "MERN Stack", "Next.js"],
  authors: [{ name: "Muhammed Salih KM" }],
  creator: "Muhammed Salih KM",
  metadataBase: new URL("https://muhammedsalih.com"), // Placeholder until domain is purchased
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muhammedsalih.com",
    title: "Muhammed Salih KM | Software Solutions",
    description: "Premium software development tailored to your business needs.",
    siteName: "Muhammed Salih KM Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Salih KM | Software Solutions",
    description: "Premium software development tailored to your business needs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* JSON-LD Structured Data for LocalBusiness / Person / SoftwareProvider */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Muhammed Salih KM",
              "jobTitle": "Software Developer",
              "url": "https://muhammedsalih.com",
              "sameAs": [
                "https://github.com/muhammedsalihkm",
                // LinkedIn URL would go here
              ],
              "knowsAbout": [
                "Custom Software Development",
                "E-Commerce Development",
                "ERP Systems",
                "School Management Software",
                "MERN Stack",
                "Next.js"
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
