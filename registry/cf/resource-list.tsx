import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ResourceListProps = ComponentPropsWithoutRef<"ul"> & {
  items: {
    id: string;
    name: string;
    href?: string;
    icon?: ReactNode;
    detail?: ReactNode;
    action?: ReactNode;
  }[];
};

export const ResourceList = forwardRef<HTMLUListElement, ResourceListProps>(function ResourceList(
  { className, items, ...props },
  ref,
) {
  return (
    <ul
      ref={ref}
      className={cn(
        "divide-y divide-(--cf-line) font-(family-name:--cf-font) text-sm text-(--cf-fg)",
        className,
      )}
      {...props}
    >
      {items.map(({ id, icon, name, detail, href, action }) => (
        <li key={id} className="flex min-h-14 items-center gap-2 py-3">
          {icon && (
            <span aria-hidden="true" className="text-(--cf-muted)">
              {icon}
            </span>
          )}
          <div className="min-w-0 flex-1 wrap-anywhere">
            {href ? (
              <a
                href={href}
                className="cf-focus flex items-center justify-between gap-2 rounded-sm font-medium hover:underline"
              >
                {name}
                <span
                  aria-hidden="true"
                  className="me-1 size-1.5 shrink-0 rotate-45 border-t border-r border-(--cf-muted) rtl:-rotate-[135deg]"
                />
              </a>
            ) : (
              <strong className="font-medium">{name}</strong>
            )}
            {detail && <div className="text-xs text-(--cf-muted)">{detail}</div>}
          </div>
          {action}
        </li>
      ))}
    </ul>
  );
});
