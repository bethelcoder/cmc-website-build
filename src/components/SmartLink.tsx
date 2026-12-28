import type { ReactNode } from "react";
import Link from "next/link";

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Internal routes use next/link, websites open in a new tab, mailto/tel open in place. */
export default function SmartLink({ href, className, children }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const isWebsite = href.startsWith("http");
  return (
    <a
      href={href}
      target={isWebsite ? "_blank" : undefined}
      rel={isWebsite ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}
