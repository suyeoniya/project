import React from "react";
import { semantics, primitives } from "@/styles/tokens";

export default function DesignShowcase() {
  // Extract keys to group them
  const colorKeys = Object.keys(semantics.colors);
  
  return (
    <div className="min-h-screen p-10 bg-gray-50 text-gray-900 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 border-b pb-6">
          <h1 className="text-4xl font-bold mb-2">Design Tokens Showcase</h1>
          <p className="text-gray-500">Figma에서 추출한 Primitive & Semantic 변수 확인</p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Semantic Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {colorKeys.map((key) => {
              // key 예시: color-background-default-default
              const cssVarName = `--${key}`;
              return (
                <div key={key} className="flex flex-col rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-white">
                  <div 
                    className="h-28 w-full border-b border-gray-100"
                    style={{ backgroundColor: `var(${cssVarName})` }}
                  />
                  <div className="p-4">
                    <p className="text-sm font-semibold truncate" title={key}>
                      {key.replace('color-', '')}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 font-mono">
                      var({cssVarName})
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Primitive Colors (Raw)</h2>
          <div className="flex flex-wrap gap-4">
            {Object.entries(primitives.colors).map(([key, hex]) => (
              <div key={key} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-200 w-48">
                <div 
                  className="w-8 h-8 rounded-full border border-gray-200 shadow-inner"
                  style={{ backgroundColor: hex as string }}
                />
                <div>
                  <p className="text-xs font-bold">{key}</p>
                  <p className="text-xs text-gray-500 font-mono">{hex as string}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
