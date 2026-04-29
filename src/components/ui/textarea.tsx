import React from "react";

export type TextareaState = "default" | "error" | "disabled";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  description?: string;
  errorMessage?: string;
  state?: TextareaState;
}

export default function Textarea({
  label,
  description,
  errorMessage,
  state = "default",
  placeholder = "내용을 입력해 주세요",
  className = "",
  ...props
}: TextareaProps) {
  const isError = state === "error";
  const isDisabled = state === "disabled";

  const borderStyle = isError
    ? "border-[var(--color-border-danger-default)]"
    : isDisabled
    ? "border-[var(--color-border-disabled-default)]"
    : "border-[var(--color-border-default-default)]";

  const bgStyle = isDisabled
    ? "bg-[var(--color-background-disabled-default)]"
    : "bg-[var(--color-background-default-default)]";

  const textStyle = isDisabled
    ? "text-[var(--color-text-disabled-on-disabled)]"
    : "text-[var(--color-text-default-default)]";

  const labelStyle = isDisabled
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
            labelStyle,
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
      <textarea
        disabled={isDisabled}
        placeholder={placeholder}
        className={[
          "w-full",
          "min-h-[120px]",
          "px-[var(--size-space-400)] py-[var(--size-space-300)]",
          "rounded-[var(--size-radius-200)]",
          "border border-solid",
          "text-[length:var(--typography-body-size-medium)]",
          "font-[var(--typography-body-font-weight-regular)]",
          "leading-[1.4]",
          "resize-none",
          "outline-none",
          "transition-colors duration-150",
          "focus:border-[var(--color-border-default-tertiary)]",
          "placeholder:text-[var(--color-text-default-tertiary)]",
          borderStyle,
          bgStyle,
          textStyle,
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
