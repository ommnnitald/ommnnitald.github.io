import { About } from "@/components/About";
import { CertificationsEducation } from "@/components/CertificationsEducation";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { educationData, siteConfig } from "@/data/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle:
    "Lead AI Engineer | GenAI & Enterprise AI Systems | ISO 27001 Implementation Lead",
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "AIVOT AI Pvt. Ltd.",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: educationData.institution,
  },
  sameAs: [siteConfig.linkedin, siteConfig.github],
  knowsAbout: [
    "Generative AI",
    "Enterprise RAG",
    "Agentic AI",
    "LangGraph",
    "LLMOps",
    "ISO/IEC 27001:2022",
    "ISO/IEC 42001:2023",
  ],
};

export default function HomePage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <CertificationsEducation />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
