import { Suspense } from "react";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/sections/Navbar";
import ScrollToSection from "@/components/sections/ScrollToSection";
import Hero from "@/components/sections/Hero";
import Company from "@/components/sections/Company";
import BusinessUnits from "@/components/sections/BusinessUnits";
import Industries from "@/components/sections/Industries";
import TechEcosystem from "@/components/sections/TechEcosystem";
import FutureTech from "@/components/sections/FutureTech";
import Leadership from "@/components/sections/Leadership";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/sections/Footer";
import { HOME_FAQS } from "@/lib/faqs";
import { faqLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(HOME_FAQS)} />
      <Navbar />
      <Suspense fallback={null}>
        <ScrollToSection />
      </Suspense>
      <main id="main">
        <Hero />
        <Company />
        <BusinessUnits />
        <Industries />
        <TechEcosystem />
        <FutureTech />
        <Leadership />
        <Careers />
        <Contact />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
