"use client";

import React from "react";

export type ButtonVariant = "primary" | "neutral" | "subtle" | "danger";
export type ButtonSize = "medium" | "small";
export type ButtonState = "default" | "hover" | "disabled";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--color-background-brand-default)]",
    "border border-[var(--color-border-brand-default)]",
    "text-[var(--color-text-brand-on-brand)]",
    "hover:bg-[var(--color-background-brand-hover)]",
  ].join(" "),
  neutral: [
    "bg-[var(--color-background-neutral-tertiary)]",
    "border border-[var(--color-border-neutral-secondary)]",
    "text-[var(--color-text-neutral-default)]",
    "hover:bg-[var(--color-background-neutral-tertiary-hover)]",
  ].join(" "),
  subtle: [
    "bg-transparent",
    "border border-transparent",
    "text-[var(--color-text-neutral-default)]",
    "hover:border-[var(--color-border-default-default)]",
  ].join(" "),
  danger: [
    "bg-[var(--color-background-danger-default)]",
    "border border-[var(--color-border-danger-default)]",
    "text-[var(--color-text-danger-on-danger)]",
    "hover:bg-[var(--color-background-danger-hover)]",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  medium: "px-[var(--size-space-300)] py-[var(--size-space-300)] text-[length:var(--typography-body-size-medium)] gap-[var(--size-space-200)] h-10",
  small: "px-[var(--size-space-200)] py-[var(--size-space-200)] text-[length:var(--typography-body-size-medium)] gap-[var(--size-space-100)] h-8",
};

export default function Button({
  variant = "primary",
  size = "medium",
  disabled,
  children = "Button",
  className = "",
  ...props
}: ButtonProps) {
  const disabledStyles = disabled
    ? "bg-[var(--color-background-disabled-default)] border-[var(--color-border-disabled-default)] text-[var(--color-text-disabled-on-disabled)] cursor-not-allowed pointer-events-none"
    : "";

  return (
    <button
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center",
        "rounded-[var(--size-radius-200)]",
        "font-[var(--typography-body-font-weight-regular)]",
        "leading-none whitespace-nowrap",
        "transition-colors duration-150",
        "cursor-pointer",
        sizeStyles[size],
        disabled ? disabledStyles : variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
