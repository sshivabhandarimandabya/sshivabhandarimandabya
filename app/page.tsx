import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Capabilities from "@/components/sections/Capabilities";
import Infrastructure from "@/components/sections/Infrastructure";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { siteConfig } from "@/data/portfolio";
import { siteDescription, siteUrl } from "@/lib/site";

export default function HomePage() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL,
  );
  const linkedinUrl = siteConfig.linkedinUrl;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    description: siteDescription,
    url: siteUrl,
    email: `mailto:${siteConfig.email}`,
    telephone: "+61450078214",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    knowsAbout: [
      "IT Support",
      "IT Infrastructure",
      "Microsoft 365",
      "Active Directory",
      "Azure AD",
      "Microsoft Azure",
      "Microsoft Intune",
      "Windows Server",
      "Hyper-V",
      "Networking",
      "Backup and recovery",
      "IT Service Management",
      "Hardware troubleshooting",
    ],
    ...(linkedinUrl ? { sameAs: [linkedinUrl] } : {}),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shiva Bhandari — Personal Portfolio",
    url: siteUrl,
    inLanguage: "en-AU",
    author: { "@type": "Person", name: siteConfig.name },
  };

  const jsonLd = JSON.stringify([personJsonLd, websiteJsonLd]).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Capabilities />
      <Infrastructure />
      <Projects />
      <Contact emailConfigured={emailConfigured} />
    </>
  );
}
