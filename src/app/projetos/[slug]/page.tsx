import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/projects/case-study-page";
import { profile } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

type ProjectRouteProps = Readonly<{
  params: { slug: string };
}>;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: ProjectRouteProps): Metadata => {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {};
  }

  const title = `${project.shortName} — Case Study`;
  const canonical = absoluteUrl(`projetos/${project.slug}`);
  const socialImage = project.screenshots[0];

  return {
    title,
    description: project.overview,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${profile.name}`,
      description: project.overview,
      type: "article",
      url: canonical,
      images: socialImage
        ? [
            {
              url: absoluteUrl(socialImage.src),
              width: socialImage.width,
              height: socialImage.height,
              alt: socialImage.alt,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${profile.name}`,
      description: project.overview,
      images: socialImage ? [absoluteUrl(socialImage.src)] : [],
    },
  };
};

export default function ProjectPage({ params }: ProjectRouteProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyPage project={project} />;
}
