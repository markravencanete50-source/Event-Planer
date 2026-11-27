import type { Metadata } from "next";
import { CountryProvider } from "@/components/site/country";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import HowItWorks from "@/components/site/HowItWorks";
import InviteShowcase from "@/components/site/InviteShowcase";
import Features from "@/components/site/Features";
import EventTypes from "@/components/site/EventTypes";
import Pricing from "@/components/site/Pricing";
import SignupForm from "@/components/site/SignupForm";
import Faq from "@/components/site/Faq";
import Footer from "@/components/site/Footer";
import { FAQ } from "@/components/site/faq-data";

export const metadata: Metadata = {
  title: { absolute: "Celebra | Event planner and online invitations for the Philippines and the US" },
  description:
    "Tell Celebra your budget and guest count. It splits the money across every expense, builds your checklist with due dates, and gives you an online invitation with an RSVP link. Weddings, baptisms, birthdays, debuts and kids' parties. Free to start.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Celebra",
    title: "Celebra: tell us your budget, we plan the rest",
    description: "Budget split, checklist, vendor tracker and online invitations for weddings, baptisms, birthdays and more. Free to start.",
  },
  twitter: { card: "summary", title: "Celebra: tell us your budget, we plan the rest" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <CountryProvider>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <InviteShowcase />
        <Features />
        <EventTypes />
        <Pricing />
        <SignupForm />
        <Faq />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </CountryProvider>
  );
}
