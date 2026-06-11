import type { ComponentType, ReactNode, SVGProps } from "react";

interface IconLinkProps {
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  children: ReactNode;
  external?: boolean;
}

export function IconLink({
  href,
  icon: Icon,
  children,
  external = false,
}: IconLinkProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{children}</span>
    </a>
  );
}
