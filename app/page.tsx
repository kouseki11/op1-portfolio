import { PortfolioShell } from "@/components/bento/PortfolioShell";
import { OWNER } from "@/lib/portfolio-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://daksana.online/#website",
      url: "https://daksana.online",
      name: "Muhamad Fadhil Daksana — Portfolio",
      description:
        "Full-Stack, Go Backend & AI Native Engineer portfolio featuring live system simulators.",
    },
    {
      "@type": "Person",
      "@id": "https://daksana.online/#person",
      name: "Muhamad Fadhil Daksana",
      alternateName: OWNER.handle,
      jobTitle: "Full-Stack Developer, Back-End Developer & AI Native Engineer",
      url: "https://daksana.online",
      email: `mailto:${OWNER.email}`,
      sameAs: [OWNER.github, OWNER.linkedin, OWNER.kirinukiUrl, OWNER.shioriUrl],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogor",
        addressRegion: "West Java",
        addressCountry: "ID",
      },
      worksFor: {
        "@type": "Organization",
        name: "PT Lumos Inisiatif Indonesia",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Universitas Terbuka",
        },
        {
          "@type": "EducationalOrganization",
          name: "SMK Wikrama Bogor",
        },
      ],
      knowsAbout: [
        "Go (Golang)",
        "Distributed Systems",
        "Payment Gateway Aggregation",
        "RabbitMQ",
        "Redis",
        "PostgreSQL",
        "Next.js",
        "TypeScript",
        "Retrieval-Augmented Generation (RAG)",
        "AI Native Engineering",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioShell />
    </>
  );
}
