import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SidebarProps = ComponentPropsWithoutRef<"nav"> & {
  heading?: string;
  links: { label: string; href: string }[];
  current?: string;
};

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  { className, heading = "Navigation", links, current, ...props },
  ref,
) {
  return (
    <nav
      ref={ref}
      aria-label={heading}
      className={cn("cf-panel min-w-52 bg-(--cf-background) p-2", className)}
      {...props}
    >
      <strong className="mb-1 block px-3 py-1 text-xs font-medium text-(--cf-muted)">
        {heading}
      </strong>
      <ul className="ms-3 border-s border-(--cf-line) ps-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={current === link.href ? "page" : undefined}
              className="cf-focus block rounded-(--cf-radius) px-3 py-2 hover:bg-(--cf-subtle) aria-[current]:bg-(--cf-subtle) aria-[current]:font-medium"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
});
