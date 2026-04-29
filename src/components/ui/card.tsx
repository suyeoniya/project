import React from "react";

export type CardSize = "large" | "small";

export interface CardProps {
  size?: CardSize;
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  size = "large",
  title,
  description,
  className = "",
  children,
}: CardProps) {
  const isSmall = size === "small";

  return (
    <div
      className={[
        "flex flex-col items-center justify-center gap-[6px]",
        "border border-solid border-[var(--color-border-default-default)]",
        "rounded-[var(--size-radius-xl)]",
        "bg-[var(--color-background-default-secondary)]",
        isSmall
          ? "p-[var(--size-space-400)] w-[157px]"
          : "p-[var(--size-space-400)] w-[326px] h-[105px]",
        className,
      ].join(" ")}
    >
      {title && (
        <p
          className={[
            "font-semibold leading-[1.2] tracking-[-0.02em]",
            "text-[var(--color-text-default-default)]",
            isSmall
              ? "text-[length:var(--typography-subheading-size-medium)]"
              : "text-[length:var(--typography-heading-size-base)]",
          ].join(" ")}
        >
          {title}
        </p>
      )}
      {description && (
        <p
          className={[
            "font-[var(--typography-body-font-weight-regular)] leading-[1.4]",
            "text-[var(--color-text-default-secondary)]",
            isSmall
              ? "text-[length:var(--typography-body-size-small)]"
              : "text-[length:var(--typography-body-size-medium)]",
          ].join(" ")}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
