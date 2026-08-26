import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";

import { profile } from "@/data/profile";
import { absoluteUrl, siteUrl } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Carlos Cândido desenvolve sistemas web, SaaS, APIs REST e integrações com C#, ASP.NET Core, React, Next.js e PostgreSQL.",
  applicationName: `Portfólio de ${profile.name}`,
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  keywords: [
    "Carlos Cândido",
    "Desenvolvedor Full Stack",
    ".NET",
    "ASP.NET Core",
    "C#",
    "Node.js",
    "Next.js",
    "React",
    "PostgreSQL",
    "SaaS",
    "Integrações",
    "APIs REST",
    "Jales",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: `Portfólio de ${profile.name}`,
    title: `${profile.name} — ${profile.role}`,
    description:
      "Sistemas web, SaaS, APIs REST e integrações com C#, ASP.NET Core, React, Next.js e PostgreSQL.",
    images: [
      {
        url: absoluteUrl("projects/sigo/sigo-dashboard.webp"),
        width: 1440,
        height: 1000,
        alt: "Dashboard do SIGO, projeto full stack de Carlos Cândido",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Sistemas web, SaaS, APIs REST e integrações com C#, ASP.NET Core, React, Next.js e PostgreSQL.",
    images: [absoluteUrl("projects/sigo/sigo-dashboard.webp")],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080a0f" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html data-theme="dark" lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
