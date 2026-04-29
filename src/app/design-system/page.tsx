"use client";

import React, { useState } from "react";
import { primitive, semantic } from "@/styles/tokens";
import Button from "@/components/ui/button";
import type { ButtonVariant, ButtonSize } from "@/components/ui/button";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Card from "@/components/ui/card";

// ─── Code Preview Component ──────────────────────────────────────────────────
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-[var(--radius-sm)] bg-[var(--color-bg-brand)] overflow-hidden">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 text-xs px-2 py-1 rounded bg-[var(--color-bg-neutral)] text-[var(--color-text-on-neutral)] hover:bg-[var(--color-bg-neutral-hover)] transition-colors"
      >
        {copied ? "✓ 복사됨" : "복사"}
      </button>
      <pre className="p-[var(--spacing-lg)] text-[var(--color-text-on-brand)] text-sm overflow-x-auto leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ─── Section wrapper ─────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-[var(--spacing-lg)]">
      <h2 className="text-[length:var(--typography-heading-size)] font-semibold tracking-tight text-[var(--color-text-default)] border-b border-[var(--color-border-default)] pb-[var(--spacing-sm)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-[var(--spacing-sm)]">
      <p className="text-sm text-[var(--color-text-default-secondary)] font-medium">{label}</p>
      <div className="flex flex-wrap items-center gap-[var(--spacing-md)]">{children}</div>
    </div>
  );
}

// ─── TABS ────────────────────────────────────────────────────────────────────
const TABS = ["색상 토큰", "타이포그래피", "Spacing", "Button", "Input", "Textarea", "Card"] as const;
type Tab = (typeof TABS)[number];

// ─── Page ────────────────────────────────────────────────────────────────────
export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<Tab>("색상 토큰");

  const primitiveColorEntries = Object.entries(primitive.color);
  // Flatten semantic colors for display
  const semanticBgKeys = Object.keys(semantic.color.background);
  const semanticTextKeys = Object.keys(semantic.color.text);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-bg-default-secondary)" }}
    >
      {/* Header */}
      <header
        className="border-b sticky top-0 z-10 backdrop-blur-sm"
        style={{
          backgroundColor: "var(--color-bg-default)",
          borderColor: "var(--color-border-default)",
        }}
      >
        <div className="max-w-6xl mx-auto px-[var(--size-space-1600)] py-[var(--size-space-600)]">
          <h1
            className="text-[length:var(--typography-subheading-size)] font-semibold"
            style={{ color: "var(--color-text-default)" }}
          >
            🎨 Design System
          </h1>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--color-text-default-secondary)" }}

          >
            Figma 기반 토큰 및 공통 컴포넌트 가이드
          </p>
        </div>
        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-[var(--size-space-1600)] flex gap-0 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={[
                "px-[var(--size-space-400)] py-[var(--size-space-300)] text-sm whitespace-nowrap border-b-2 transition-colors",
                activeTab === tab
                  ? "border-[var(--color-border-brand)] text-[var(--color-text-brand)] font-semibold"
                  : "border-transparent text-[var(--color-text-default-secondary)] hover:text-[var(--color-text-default)]",
              ].join(" ")}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-[var(--spacing-2xl)] py-[var(--spacing-2xl)] flex flex-col gap-[var(--spacing-2xl)]">
        {/* ── 색상 토큰 ─────────────────────────────────────── */}
        {activeTab === "색상 토큰" && (
          <>
            <Section title="Primitive Colors (원시 색상)">
              <div className="flex flex-wrap gap-[var(--spacing-md)]">
                {primitiveColorEntries.map(([key, hex]) => (
                  <div key={key} className="flex flex-col items-center gap-2 w-20">
                    <div
                      className="w-12 h-12 rounded-full border shadow-sm"
                      style={{
                        backgroundColor: hex as string,
                        borderColor: "var(--color-border-default)",
                      }}
                    />
                    <p className="text-[10px] text-center font-mono" style={{ color: "var(--color-text-default-secondary)" }}>
                      {key}
                    </p>
                    <p className="text-[10px] text-center font-mono" style={{ color: "var(--color-text-default-tertiary)" }}>
                      {hex as string}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Semantic — Background">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[var(--spacing-md)]">
                {semanticBgKeys.map((key) => (
                  <div
                    key={key}
                    className="rounded-[var(--radius-sm)] overflow-hidden border shadow-sm"
                    style={{ borderColor: "var(--color-border-default)", backgroundColor: "var(--color-bg-default)" }}
                  >
                    <div className="h-12 w-full" style={{ backgroundColor: `var(--color-bg-${key.replace(/([A-Z])/g, '-$1').toLowerCase()})` }} />
                    <div className="p-[var(--spacing-sm)]">
                      <p className="text-xs font-semibold truncate" style={{ color: "var(--color-text-default)" }}>
                        bg-{key}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Semantic — Text">
              <div className="flex flex-col gap-[var(--spacing-xs)]">
                {semanticTextKeys.map((key) => (
                  <div key={key} className="flex items-center gap-[var(--spacing-md)]">
                    <span className="w-48 text-xs font-mono" style={{ color: "var(--color-text-default-secondary)" }}>text-{key}</span>
                    <span className="text-sm" style={{ color: `var(--color-text-${key.replace(/([A-Z])/g, '-$1').toLowerCase()})` }}>
                      샘플 텍스트 Sample Text
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* ── 타이포그래피 ──────────────────────────────────── */}
        {activeTab === "타이포그래피" && (
          <>
            <Section title="Typography Scale">
              {[
                {
                  label: "Title Hero",
                  token: "--typography-title-hero-size",
                  weightToken: "--typography-title-hero-weight",
                  px: "72px", weight: "700", desc: "최상위 히어로 제목",
                },
                {
                  label: "Title Page",
                  token: "--typography-title-page-size",
                  weightToken: "--typography-title-page-weight",
                  px: "48px", weight: "700", desc: "페이지 레벨 제목",
                },
                {
                  label: "Subtitle",
                  token: "--typography-subtitle-size",
                  weightToken: "--typography-subtitle-weight",
                  px: "32px", weight: "400", desc: "섹션 부제목",
                },
                {
                  label: "Heading",
                  token: "--typography-heading-size",
                  weightToken: "--typography-heading-weight",
                  px: "24px", weight: "600", desc: "콘텐츠 헤딩",
                },
                {
                  label: "Subheading",
                  token: "--typography-subheading-size",
                  weightToken: "--typography-subheading-weight",
                  px: "20px", weight: "400", desc: "서브섹션 헤딩",
                },
                {
                  label: "Body Medium",
                  token: "--typography-body-size",
                  weightToken: "--typography-body-weight",
                  px: "16px", weight: "400", desc: "기본 본문",
                },
                {
                  label: "Body Medium Strong",
                  token: "--typography-body-size",
                  weightToken: "--typography-body-strong-weight",
                  px: "16px", weight: "600", desc: "강조 본문",
                },
                {
                  label: "Body Small",
                  token: "--typography-body-small-size",
                  weightToken: "--typography-body-small-weight",
                  px: "14px", weight: "400", desc: "캡션 / 보조 텍스트",
                },
                {
                  label: "Code",
                  token: "--typography-code-size",
                  weightToken: "--typography-code-weight",
                  px: "16px", weight: "400", desc: "인라인 코드",
                  mono: true,
                },
              ].map(({ label, token, weightToken, px, weight, desc, mono }) => (
                <div
                  key={label}
                  className="grid grid-cols-[200px_1fr] items-center gap-[var(--spacing-lg)] border-b py-[var(--spacing-md)]"
                  style={{ borderColor: "var(--color-border-default)" }}
                >
                  {/* Meta */}
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold" style={{ color: "var(--color-text-default)" }}>
                      {label}
                    </p>
                    <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-secondary)" }}>
                      {desc}
                    </p>
                    <div className="flex flex-col gap-0.5 mt-1">
                      <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-tertiary)" }}>
                        size: var({token})
                      </p>
                      <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-tertiary)" }}>
                        weight: var({weightToken})
                      </p>
                      <p className="text-[10px] font-mono" style={{ color: "var(--color-text-brand-secondary)" }}>
                        {px} / w{weight}
                      </p>
                    </div>
                  </div>
                  {/* Sample */}
                  <p
                    style={{
                      fontSize: px,
                      fontWeight: weight,
                      fontFamily: mono ? "monospace" : undefined,
                      color: "var(--color-text-default)",
                      lineHeight: 1.2,
                    }}
                  >
                    {mono ? "const x = 'hello'" : "디자인 시스템 Typography"}
                  </p>
                </div>
              ))}
            </Section>

            <Section title="Font Weight Scale">
              <div className="flex flex-col gap-[var(--spacing-md)]">
                {[
                  { label: "Regular", token: "--primitive-typography-weight-regular", weight: 400 },
                  { label: "Semibold", token: "--primitive-typography-weight-semibold", weight: 600 },
                  { label: "Bold", token: "--primitive-typography-weight-bold", weight: 700 },
                ].map(({ label, token, weight }) => (
                  <div key={label} className="flex items-center gap-[var(--spacing-lg)]">
                    <div className="w-48 shrink-0">
                      <p className="text-xs font-mono" style={{ color: "var(--color-text-default-secondary)" }}>{label} ({weight})</p>
                      <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-tertiary)" }}>var({token})</p>
                    </div>
                    <p style={{ fontSize: "20px", fontWeight: weight, color: "var(--color-text-default)" }}>
                      The quick brown fox jumps over the lazy dog
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* ── Spacing ──────────────────────────────────────── */}
        {activeTab === "Spacing" && (
          <Section title="Spacing Scale">
            {[
              { semantic: "xxs",  name: "--spacing-xxs",  value: "4px" },
              { semantic: "xs",   name: "--spacing-xs",   value: "8px" },
              { semantic: "sm",   name: "--spacing-sm",   value: "12px" },
              { semantic: "md",   name: "--spacing-md",   value: "16px" },
              { semantic: "lg",   name: "--spacing-lg",   value: "24px" },
              { semantic: "xl",   name: "--spacing-xl",   value: "32px" },
              { semantic: "2xl",  name: "--spacing-2xl",  value: "64px" },
              { semantic: "3xl",  name: "--spacing-3xl",  value: "96px" },
              { semantic: "4xl",  name: "--spacing-4xl",  value: "160px" },
            ].map(({ semantic: s, name, value }) => (
              <div key={name} className="flex items-center gap-[var(--spacing-lg)]">
                <div className="w-52 shrink-0">
                  <p className="text-xs font-semibold" style={{ color: "var(--color-text-default)" }}>spacing-{s}</p>
                  <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-secondary)" }}>{name}</p>
                  <p className="text-[10px] font-mono" style={{ color: "var(--color-text-default-tertiary)" }}>{value}</p>
                </div>
                <div
                  className="h-6 rounded-sm"
                  style={{ width: value, backgroundColor: "var(--color-bg-brand)", minWidth: "4px" }}
                />
              </div>
            ))}
          </Section>
        )}

        {/* ── Button ───────────────────────────────────────── */}
        {activeTab === "Button" && (
          <>
            <Section title="Button Variants">
              {(["primary", "neutral", "subtle", "danger"] as ButtonVariant[]).map((variant) => (
                <Row key={variant} label={`variant="${variant}"`}>
                  {(["medium", "small"] as ButtonSize[]).map((size) => (
                    <Button key={size} variant={variant} size={size}>
                      {variant} / {size}
                    </Button>
                  ))}
                  <Button variant={variant} disabled>
                    disabled
                  </Button>
                </Row>
              ))}
            </Section>

            <Section title="사용 예시">
              <CodeBlock
                code={`import Button from "@/components/ui/button";

// Primary (기본)
<Button variant="primary" size="medium">저장</Button>

// Neutral
<Button variant="neutral" size="small">취소</Button>

// Danger
<Button variant="danger">삭제</Button>

// Disabled
<Button variant="primary" disabled>처리 중...</Button>`}
              />
            </Section>
          </>
        )}

        {/* ── Input ────────────────────────────────────────── */}
        {activeTab === "Input" && (
          <>
            <Section title="Input States">
              <Row label='state="default"'>
                <div className="w-72">
                  <Input label="이메일" placeholder="example@email.com" state="default" />
                </div>
              </Row>
              <Row label='state="error"'>
                <div className="w-72">
                  <Input
                    label="이메일"
                    placeholder="example@email.com"
                    state="error"
                    errorMessage="올바른 이메일 형식이 아닙니다."
                  />
                </div>
              </Row>
              <Row label='state="disabled"'>
                <div className="w-72">
                  <Input
                    label="이메일"
                    placeholder="사용 불가"
                    state="disabled"
                  />
                </div>
              </Row>
              <Row label="With description">
                <div className="w-72">
                  <Input
                    label="비밀번호"
                    description="8자 이상, 특수문자 포함"
                    placeholder="비밀번호 입력"
                    state="default"
                  />
                </div>
              </Row>
            </Section>

            <Section title="사용 예시">
              <CodeBlock
                code={`import Input from "@/components/ui/input";

// Default
<Input label="이메일" placeholder="example@email.com" />

// Error
<Input
  label="이메일"
  state="error"
  errorMessage="올바른 이메일 형식이 아닙니다."
/>

// With description
<Input
  label="비밀번호"
  description="8자 이상, 특수문자 포함"
  placeholder="비밀번호 입력"
/>

// Disabled
<Input label="이메일" state="disabled" />`}
              />
            </Section>
          </>
        )}

        {/* ── Textarea ─────────────────────────────────────── */}
        {activeTab === "Textarea" && (
          <>
            <Section title="Textarea States">
              <Row label='state="default"'>
                <div className="w-96">
                  <Textarea label="문의 내용" placeholder="내용을 입력해 주세요" state="default" />
                </div>
              </Row>
              <Row label='state="error"'>
                <div className="w-96">
                  <Textarea
                    label="문의 내용"
                    placeholder="내용을 입력해 주세요"
                    state="error"
                    errorMessage="문의 내용은 10자 이상 입력해 주세요."
                  />
                </div>
              </Row>
              <Row label='state="disabled"'>
                <div className="w-96">
                  <Textarea
                    label="문의 내용"
                    placeholder="사용 불가"
                    state="disabled"
                  />
                </div>
              </Row>
              <Row label="rows prop">
                <div className="w-96">
                  <Textarea
                    label="긴 문의 내용"
                    placeholder="rows={10}으로 높이를 조절할 수 있습니다."
                    rows={10}
                  />
                </div>
              </Row>
            </Section>

            <Section title="사용 예시">
              <CodeBlock
                code={`import Textarea from "@/components/ui/textarea";

// Default
<Textarea label="문의 내용" placeholder="내용을 입력해 주세요" />

// Error
<Textarea
  label="문의 내용"
  state="error"
  errorMessage="문의 내용은 10자 이상 입력해 주세요."
/>

// Disabled
<Textarea label="문의 내용" state="disabled" />

// 높이 조절
<Textarea label="긴 내용" rows={10} />`}
              />
            </Section>
          </>
        )}

        {/* ── Card ─────────────────────────────────────────── */}
        {activeTab === "Card" && (
          <>
            <Section title="Card Sizes">
              <Row label='size="large"'>
                <Card size="large" title="4,000+" description="커뮤니티 멤버" />
              </Row>
              <Row label='size="small"'>
                <Card size="small" title="10년+" description="디자인 실무 경력" />
              </Row>
              <Row label="Custom content">
                <Card size="large" className="!w-auto !h-auto">
                  <div className="flex flex-col items-center gap-2 p-2">
                    <span className="text-3xl">🎨</span>
                    <p className="text-sm font-semibold" style={{ color: "var(--color-text-default-default)" }}>
                      커스텀 카드
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-text-default-secondary)" }}>
                      children을 자유롭게 구성할 수 있습니다
                    </p>
                  </div>
                </Card>
              </Row>
            </Section>

            <Section title="사용 예시">
              <CodeBlock
                code={`import Card from "@/components/ui/card";

// Large (기본)
<Card size="large" title="4,000+" description="커뮤니티 멤버" />

// Small
<Card size="small" title="10년+" description="디자인 실무 경력" />

// Custom children
<Card size="large">
  <span>🎨 커스텀 콘텐츠</span>
</Card>`}
              />
            </Section>
          </>
        )}
      </main>
    </div>
  );
}
