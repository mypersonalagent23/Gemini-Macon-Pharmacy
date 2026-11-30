import Link from "next/link";
import type { SiteAction } from "@/lib/pharmacy";

interface ActionButtonsProps {
  actions: readonly SiteAction[];
  size?: "md" | "sm";
  layout?: "row" | "stack";
}

function isDirectLink(href: string) {
  return (
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("http://") ||
    href.startsWith("https://")
  );
}

export function ActionButtons({
  actions,
  size = "md",
  layout = "row",
}: ActionButtonsProps) {
  const sizeClass = size === "sm" ? " btn-sm" : "";

  return (
    <div className={layout === "stack" ? "rail-actions" : "hero-actions"}>
      {actions.map((action, index) => {
        const className = `btn ${index === 0 ? "btn-primary" : "btn-blue"}${sizeClass}`;
        if (isDirectLink(action.href)) {
          const external = action.href.startsWith("http");
          return (
            <a
              key={action.label}
              href={action.href}
              className={className}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {action.label}
            </a>
          );
        }

        return (
          <Link key={action.label} href={action.href} className={className}>
            {action.label}
          </Link>
        );
      })}
    </div>
  );
}
