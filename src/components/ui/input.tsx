"use client";

import React from "react";

export type InputState = "default" | "error" | "disabled";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  state?: InputState;
}

export default function Input({
  label,
  description,
  errorMessage,
  state = "default",
  placeholder = "Placeholder",
  className = "",
  ...props
}: InputProps) {
  const isError = state === "error";
  const isDisabled = state === "disabled";

  const inputBorderStyle = isError
    ? "border-[var(--color-border-danger-default)]"
    : isDisabled
    ? "border-[var(--color-border-disabled-default)]"
    : "border-[var(--color-border-default-default)]";

  const inputBgStyle = isDisabled
    ? "bg-[var(--color-background-disabled-default)]"
    : "bg-[var(--color-background-default-default)]";

  const inputTextStyle = isDisabled
    ? "text-[var(--color-text-disabled-on-disabled)]"
    : "text-[var(--color-text-default-default)]";

  const labelTextStyle = isDisabled
    ? "text-[var(--color-text-disabled-default)]"
    : "text-[var(--color-text-default-default)]";

  return (
    <div className={`flex flex-col gap-[var(--size-space-200)] items-start w-full ${className}`}>
      {label && (
        <label
          className={[
            "text-[length:var(--typography-body-size-medium)]",
            "font-[var(--typography-body-font-weight-regular)]",
            "leading-[1.4]",
            labelTextStyle,
          ].join(" ")}
        >
          {label}
        </label>
      )}
      {description && (
        <p className="text-[length:var(--typography-body-size-medium)] text-[var(--color-text-default-secondary)] leading-[1.4]">
          {description}
        </p>
      )}
      <input
        disabled={isDisabled}
        placeholder={placeholder}
        className={[
          "w-full",
          "px-[var(--size-space-400)] py-[var(--size-space-300)]",
          "rounded-[var(--size-radius-200)]",
          "border border-solid",
          "text-[length:var(--typography-body-size-medium)]",
          "font-[var(--typography-body-font-weight-regular)]",
          "leading-none",
          "outline-none",
          "transition-colors duration-150",
          "focus:border-[var(--color-border-default-tertiary)]",
          inputBorderStyle,
          inputBgStyle,
          inputTextStyle,
        ].join(" ")}
        {...props}
      />
      {isError && errorMessage && (
        <p className="text-[length:var(--typography-body-size-medium)] text-[var(--color-text-danger-default)] leading-[1.4]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
