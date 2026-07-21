"use client";

import { forwardRef, type ReactNode, type MouseEventHandler } from "react";
import { useMagnetic } from "@/hooks/site/use-magnetic";
import { useRoute } from "@/lib/site/store";
import type { PageName } from "@/lib/site/content";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  magnetic?: boolean;
  // Internal navigation target (uses the SPA router)
  to?: PageName;
  anchor?: string;
  caseSlug?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
}

const sizeClass: Record<Size, string> = {
  sm: "bb-btn--sm",
  md: "",
  lg: "bb-btn--lg",
};
const variantClass: Record<Variant, string> = {
  primary: "bb-btn--primary",
  secondary: "bb-btn--secondary",
  ghost: "bb-btn--ghost",
};

/**
 * BlackBee button. Renders <a> if `href` or `to` is set, else <button>.
 * Magnetic effect auto-enabled on `primary` variant unless `magnetic={false}`.
 */
export const BBButton = forwardRef<HTMLElement, ButtonBaseProps>(function BBButton(
  {
    variant = "primary",
    size = "md",
    children,
    className = "",
    magnetic,
    to,
    anchor,
    caseSlug,
    href,
    onClick,
    type = "button",
    disabled,
    ...rest
  },
  _ref
) {
  const go = useRoute((s) => s.go);
  const magRef = useMagnetic<HTMLElement>({
    strength: 0.22,
    radius: 70,
  });

  const enableMagnetic =
    magnetic ?? (variant === "primary" && typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches);

  const classes = `bb-btn ${variantClass[variant]} ${sizeClass[size]} ${className}`;

  const handleInternal = (e: React.MouseEvent<HTMLElement>) => {
    if (onClick) onClick(e);
    if (to) go(to, { anchor, caseSlug });
  };

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        ref={magRef as React.Ref<HTMLAnchorElement>}
        onClick={onClick}
        aria-label={rest["aria-label"]}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <a
        href="#"
        className={classes}
        ref={magRef as React.Ref<HTMLAnchorElement>}
        onClick={(e) => {
          e.preventDefault();
          handleInternal(e);
        }}
        aria-label={rest["aria-label"]}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      ref={magRef as React.Ref<HTMLButtonElement>}
      onClick={onClick}
      disabled={disabled}
      aria-label={rest["aria-label"]}
    >
      {children}
    </button>
  );
});
