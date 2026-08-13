import { PortfolioPage } from "@/components/home/portfolio-page";
import { isConfiguredLink, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publicAssetExists } from "@/lib/assets";
import { absoluteUrl } from "@/lib/site";

export default function HomePage() {
  const photoAvailable = publicAssetExists(profile.photo.src);
  const resumeAvailable = publicAssetExists(profile.resume.src);
  const configuredProfiles = Object.values(profile.contact)
    .filter(({ href }) => isConfiguredLink(href) && href.startsWith("http"))
    .map(({ href }) => href);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jales",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    alumniOf: profile.education.map((education) => ({
      "@type": "EducationalOrganization",
      name: education.institution,
    })),
    knowsAbout: [
      ...profile.technologies.flatMap(({ items }) => items),
      ...profile.engineeringPrinciples.map(({ title }) => title),
    ],
    sameAs: configuredProfiles,
    subjectOf: projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      url: absoluteUrl(`projetos/${project.slug}`),
    })),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <PortfolioPage
        photoAvailable={photoAvailable}
        resumeAvailable={resumeAvailable}
      />
    </>
  );
}
