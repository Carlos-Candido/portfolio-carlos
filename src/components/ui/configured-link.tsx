import { LockKeyhole } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { isConfiguredLink } from "@/data/profile";

type ConfiguredLinkProps = Readonly<{
  href: string;
  children: ReactNode;
  className: string;
  ariaLabel?: string;
  showUnavailableIcon?: boolean;
}> &
  Pick<ComponentPropsWithoutRef<"a">, "download">;

export const ConfiguredLink = ({
  href,
  children,
  className,
  ariaLabel,
  download,
  showUnavailableIcon = false,
}: ConfiguredLinkProps) => {
  if (!isConfiguredLink(href)) {
    return (
      <span
        aria-disabled="true"
        aria-label={`${ariaLabel ?? String(children)} — link ainda não configurado`}
        className={`${className} is-disabled`}
        role="link"
        title="Link disponível em breve"
      >
        {children}
        {showUnavailableIcon ? (
          <LockKeyhole aria-hidden="true" size={14} />
        ) : null}
      </span>
    );
  }

  return (
    <a
      aria-label={ariaLabel}
      className={className}
      download={download}
      href={href}
      rel="noreferrer"
      target={href.startsWith("http") ? "_blank" : undefined}
    >
      {children}
    </a>
  );
};
