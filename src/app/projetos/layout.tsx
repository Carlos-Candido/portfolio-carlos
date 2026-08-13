import type { PropsWithChildren } from "react";

import { PageTransition } from "@/components/ui/page-transition";

export default function ProjectsLayout({ children }: PropsWithChildren) {
  return <PageTransition>{children}</PageTransition>;
}
