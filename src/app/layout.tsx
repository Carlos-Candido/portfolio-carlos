import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";

import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Portfólio de Carlos Cândido, desenvolvedor Full Stack com foco em .NET, aplicações web, APIs, sistemas de gestão e automações.",
  applicationName: `Portfólio de ${profile.name}`,
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  keywords: [
    "Carlos Cândido",
    "Desenvolvedor Full Stack",
    ".NET",
    "ASP.NET Core",
    "Next.js",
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
      "Desenvolvedor Full Stack com foco em .NET, aplicações web, APIs, sistemas de gestão e automações.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Desenvolvedor Full Stack com foco em .NET, aplicações web, APIs, sistemas de gestão e automações.",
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
