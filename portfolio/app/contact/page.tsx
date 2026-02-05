import type { Metadata } from "next";

import Header from "@/Components/Header";
import ContactSection from "@/Components/ContactSection";
import Footer from "@/Components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Minindu Abeywardena — contact details and a quick message form.",
  alternates: {
    canonical: "https://mininduabeywardena.xyz/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
