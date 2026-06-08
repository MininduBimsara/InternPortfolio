import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./animations.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mininduabeywardena.xyz"),
  title: {
    default: "Minindu Abeywardena | Intern Software Engineer Portfolio",
    template: "%s | Minindu Abeywardena",
  },
  description:
    "Minindu Abeywardena - Intern Software Engineer specializing in full-stack development, modern web technologies, and creating pixel-perfect user interfaces. Explore my projects, experience, and technical skills.",
  keywords: [
    "Minindu Abeywardena",
    "Minindu",
    "Abeywardena",
    "Bimsara",
    "Minindu Bimsara",
    "Bimsara Abeywardena",
    "Intern Software Engineer",
    "Intern",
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
    title: "Minindu Abeywardena | Intern Software Engineer Portfolio",
    description:
      "Intern Software Engineer crafting pixel-perfect interfaces and elegant code. Explore my projects, experience, and technical skills.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Minindu Abeywardena - Intern Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minindu Abeywardena | Intern Software Engineer Portfolio",
    description:
      "Intern Software Engineer crafting pixel-perfect interfaces and elegant code.",
    images: ["/og-image.png"],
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
    jobTitle: "Intern Software Engineer",
    description:
      "Intern Software Engineer specializing in full-stack development and modern web technologies",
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
