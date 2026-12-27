import type { HTMLAttributes, ReactNode } from "react";

export function GlassPanel({
  children,
  className = "",
  diamonds = true,
  dashed = false,
  lit = false,
  as: Tag = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  diamonds?: boolean;
  dashed?: boolean;
  lit?: boolean;
  as?: "div" | "article" | "section" | "aside" | "figure" | "li";
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={[
        "glass-panel",
        dashed ? "glass-panel-dashed" : "",
        lit ? "glass-panel-lit" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {diamonds ? (
        <>
          <span className="glass-diamond glass-diamond-tl" aria-hidden />
          <span className="glass-diamond glass-diamond-tr" aria-hidden />
          <span className="glass-diamond glass-diamond-bl" aria-hidden />
          <span className="glass-diamond glass-diamond-br" aria-hidden />
        </>
      ) : null}
      {children}
    </Tag>
  );
}
