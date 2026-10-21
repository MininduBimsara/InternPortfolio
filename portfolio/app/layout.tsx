import type { Metadata } from "next";
import { geistSans, geistMono } from "@/app/fonts";
import "./globals.css";
import "./animations.css";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mininduabeywardena.xyz"),
  title: {
    default: "Minindu Abeywardena | Software Engineer Portfolio",
    template: "%s | Minindu Abeywardena",
  },
  description:
    "Minindu Abeywardena - Software Engineer specializing in full-stack development, GIS-integrated platforms, and applied AI. Explore my research, projects, experience, and technical skills.",
  keywords: [
    "Minindu Abeywardena",
    "Minindu",
    "Abeywardena",
    "Bimsara",
    "Minindu Bimsara",
    "Bimsara Abeywardena",
    "Software Engineer",
    "GIS",
    "LangGraph",
    "Agentic AI",
    "Laravel",
    "Full Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Portfolio",
    "Software Development",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Developer",
  ],
  authors: [{ name: "Minindu Abeywardena" }],
  creator: "Minindu Abeywardena",
  publisher: "Minindu Abeywardena",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.mininduabeywardena.xyz",
    siteName: "Minindu Abeywardena Portfolio",
    title: "Minindu Abeywardena | Software Engineer Portfolio",
    description:
      "Software Engineer building GIS-integrated platforms, full-stack systems, and applied AI. Explore my research, projects, and experience.",
    images: [
      {
        url: "/og-image (1).png",
        width: 1200,
        height: 630,
        alt: "Minindu Abeywardena -  Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minindu Abeywardena | Software Engineer Portfolio",
    description:
      "Software Engineer building GIS-integrated platforms, full-stack systems, and applied AI.",
    images: ["/og-image (1).png"],
    creator: "@MininduBimsara",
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
  alternates: {
    canonical: "https://www.mininduabeywardena.xyz",
  },
  verification: googleSiteVerification
    ? {
        google: googleSiteVerification,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Minindu Abeywardena",
    url: "https://www.mininduabeywardena.xyz",
    image: "https://www.mininduabeywardena.xyz/newblack1.jpeg",
    jobTitle: "Software Engineer",
    description:
      "Software Engineer specializing in full-stack development, GIS-integrated platforms, and applied AI",
    sameAs: [
      "https://github.com/MininduBimsara",
      "https://www.linkedin.com/in/minindu-abeywardena",
      "https://twitter.com/MininduBimsara",
    ],
    knowsAbout: [
      "Software Development",
      "Web Development",
      "React",
      "Next.js",
      "TypeScript",
      "Full Stack Development",
      "Frontend Development",
      "Backend Development",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
