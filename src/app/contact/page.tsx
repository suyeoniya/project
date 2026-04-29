"use client";

import React, { useState } from "react";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Button from "@/components/ui/button";
import { submitContact } from "@/lib/api";
import { useAsync } from "@/hooks/useAsync";

// 한글만 허용하는 유효성 검사 (공백 포함)
const KOREAN_REGEX = /^[가-힣\s]*$/;
// 이메일 유효성 검사
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name: string;
  email: string;
  message: string;
}

type TouchedFields = Record<keyof FormValues, boolean>;

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<TouchedFields>({ name: false, email: false, message: false });
  const { data: submitSuccessData, loading, error: apiError, execute: executeSubmit } = useAsync(submitContact);

  // ── 유효성 검사 함수 ─────────────────────────────────
  const validateName = (val: string): string => {
    if (!val.trim()) return "이름을 입력해 주세요.";
    if (!KOREAN_REGEX.test(val)) return "이름은 한글로만 입력해 주세요.";
    return "";
  };

  const validateEmail = (val: string): string => {
    if (!val.trim()) return "이메일을 입력해 주세요.";
    if (!EMAIL_REGEX.test(val)) return "올바른 이메일 형식으로 입력해 주세요.";
    return "";
  };

  const validateMessage = (val: string): string => {
    if (!val.trim()) return "문의 내용을 입력해 주세요.";
    if (val.trim().length < 10) return "문의 내용은 10자 이상 입력해 주세요.";
    return "";
  };

  const validateField = (field: keyof FormValues, val: string): string => {
    if (field === "name") return validateName(val);
    if (field === "email") return validateEmail(val);
    return validateMessage(val);
  };

  // ── 버튼 활성 조건: 3개 필드 모두 유효 ────────────────
  const isNameValid = KOREAN_REGEX.test(values.name) && values.name.trim().length > 0;
  const isEmailValid = EMAIL_REGEX.test(values.email);
  const isMessageValid = values.message.trim().length >= 10;
  const canSubmit = isNameValid && isEmailValid && isMessageValid;

  // ── 이벤트 핸들러 ─────────────────────────────────────
  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const nameErr = validateName(values.name);
    const emailErr = validateEmail(values.email);
    const messageErr = validateMessage(values.message);
    setErrors({ name: nameErr, email: emailErr, message: messageErr });
    setTouched({ name: true, email: true, message: true });
    if (nameErr || emailErr || messageErr) return;

    const result = await executeSubmit({
      name: values.name,
      email: values.email,
      message: values.message,
    });

    if (result.status === "success") {
      setValues({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
      setErrors({ name: "", email: "", message: "" });
    }
  };

  // ── 버튼 안내 레이블 ──────────────────────────────────
  const buttonLabel = (() => {
    if (!isNameValid && !isEmailValid && !isMessageValid) return "이름, 이메일, 문의 내용을 입력해 주세요";
    if (!isNameValid) return "이름(한글)을 입력해 주세요";
    if (!isEmailValid) return "이메일을 입력해 주세요";
    if (!isMessageValid) return "문의 내용을 10자 이상 입력해 주세요";
    return "문의 제출하기";
  })();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-[var(--size-space-800)] py-[var(--size-space-1600)]"
      style={{ backgroundColor: "var(--color-background-default-secondary)" }}
    >
      {/* Page Header */}
      <div className="flex flex-col items-center gap-[var(--size-space-300)] mb-[var(--size-space-1600)] text-center">
        <p
          className="text-xs font-bold uppercase tracking-[1.4px]"
          style={{ color: "#2563eb" }}
        >
          Contact
        </p>
        <h1
          className="text-[length:var(--typography-title-page-size-base)] font-bold tracking-[-0.96px] leading-[1.2]"
          style={{ color: "var(--color-text-default-default)" }}
        >
          교육 문의 &amp; 협업
        </h1>
        <p
          className="text-[length:var(--typography-body-size-medium)] leading-[1.4] max-w-[520px]"
          style={{ color: "var(--color-text-default-secondary)" }}
        >
          기업 출강, 온라인 강의 협업, 또는 디자인 관련 문의가 있으시면 편하게 연락주세요.
        </p>
      </div>

      {/* Form Card */}
      <div
        className="w-full max-w-[640px] rounded-[var(--size-radius-xl)] p-[var(--size-space-1600)] flex flex-col gap-[var(--size-space-600)]"
        style={{
          backgroundColor: "var(--color-background-default-default)",
          border: "1px solid var(--color-border-default-default)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}
      >
        {/* Success banner */}
        {submitSuccessData && !loading && (
          <div
            className="rounded-[var(--size-radius-200)] px-[var(--size-space-400)] py-[var(--size-space-300)] text-[length:var(--typography-body-size-medium)] leading-[1.4]"
            style={{
              backgroundColor: "var(--color-background-positive-tertiary)",
              color: "var(--color-text-positive-default)",
              border: "1px solid var(--color-border-positive-default)",
            }}
          >
            ✅ 문의가 성공적으로 접수되었습니다. 빠르게 답변 드리겠습니다.
          </div>
        )}

        {/* Error banner */}
        {apiError && !loading && (
          <div
            className="rounded-[var(--size-radius-200)] px-[var(--size-space-400)] py-[var(--size-space-300)] text-[length:var(--typography-body-size-medium)] leading-[1.4]"
            style={{
              backgroundColor: "#fee2e2",
              color: "#dc2626",
              border: "1px solid #f87171",
            }}
          >
            ⚠️ 오류가 발생했습니다: {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[var(--size-space-600)]">
          {/* 이름 */}
          <Input
            id="contact-name"
            label="이름 (한글)"
            placeholder="홍길동"
            value={values.name}
            state={touched.name && errors.name ? "error" : "default"}
            errorMessage={errors.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
          />

          {/* 이메일 */}
          <Input
            id="contact-email"
            label="이메일"
            type="email"
            placeholder="example@email.com"
            value={values.email}
            state={touched.email && errors.email ? "error" : "default"}
            errorMessage={errors.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
          />

          {/* 문의 내용 */}
          <div className="flex flex-col gap-[var(--size-space-100)]">
            <Textarea
              id="contact-message"
              label="문의 내용"
              placeholder="문의하실 내용을 10자 이상 입력해 주세요."
              value={values.message}
              state={touched.message && errors.message ? "error" : "default"}
              errorMessage={errors.message}
              rows={6}
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
            />
            {/* 글자 수 카운터 */}
            <p
              className="text-right text-xs"
              style={{
                color: isMessageValid
                  ? "var(--color-text-positive-default)"
                  : "var(--color-text-default-tertiary)",
              }}
            >
              {values.message.length}자 {isMessageValid ? "✓" : "/ 최소 10자"}
            </p>
          </div>

          {/* 제출 버튼 — 3개 필드 모두 유효할 때만 primary + 활성화 */}
          <Button
            type="submit"
            variant={canSubmit && !loading ? "primary" : "neutral"}
            size="medium"
            disabled={!canSubmit || loading}
            className="w-full justify-center"
          >
            {loading ? "전송 중..." : buttonLabel}
          </Button>
        </form>

        {/* 안내 */}
        <p
          className="text-center text-[length:var(--typography-body-size-small)] leading-[1.4]"
          style={{ color: "var(--color-text-default-tertiary)" }}
        >
          이름은 한글만 · 이메일 형식 필수 · 문의 내용 10자 이상
        </p>
      </div>
    </div>
  );
}
