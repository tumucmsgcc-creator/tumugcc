"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { getSiteContent } from "@/lib/cms";

export default function RealIngredients() {
  const [content, setContent] = useState(getSiteContent());

  useEffect(() => {
    fetch("/api/cms")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.content) setContent(data.content);
      })
      .catch(() => {});
  }, []);

  const real = content?.home?.realIngredients || {
    eyebrow: "JUST 3 STEPS",
    heading: "UNIQUELY DELICIOUS",
    headingLine1: "UNIQUELY",
    headingLine2: "DELICIOUS",
    description: "Bake It • Fill It • Serve It",
    step1: "Bake It",
    step2: "Fill It",
    step3: "Serve It",
  };

  return (
    <section className="relative w-full bg-[#F8F4EC] sm:bg-[#F5A8B8] overflow-hidden flex flex-col sm:flex-row sm:items-center sm:min-h-[640px] lg:min-h-[100dvh]">
      {/* Mobile: Stacked Top Image | Tablet/Desktop: Full-bleed Background Image */}
      <div className="relative w-full h-[380px] sm:h-auto sm:absolute sm:inset-0 z-0 pointer-events-none shrink-0">
        <Image
          src="/images/tumu/real_ingredients_clean.jpg"
          alt="Real Ingredients - Strawberry TUMU explosion"
          fill
          quality={95}
          sizes="100vw"
          className="object-cover object-left sm:object-center"
        />
      </div>

      {/* Mobile: Cream Panel Below | Tablet/Desktop: Right-aligned Text directly on Pink */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 py-12 sm:py-20 sm:px-12 lg:px-8 xl:px-12 flex justify-start sm:justify-end bg-[#F8F4EC] sm:bg-transparent">
        <div className="w-full sm:max-w-[340px] lg:w-[32%] lg:max-w-[380px] flex flex-col justify-center items-start">
          {/* Eyebrow - Matching Hero font format */}
          <span className="font-heading text-[15px] xs:text-[17px] sm:text-lg lg:text-xl text-[#DB3E59] uppercase tracking-wide leading-tight mb-3 block">
            {real.eyebrow || "JUST 3 STEPS"}
          </span>

          {/* Main Heading - Matching Hero font format */}
          <h2 className="font-black uppercase tracking-tight leading-[0.92] mb-6 text-[36px] xs:text-[40px] sm:text-[46px] lg:text-[40px] xl:text-[56px] 2xl:text-[68px]">
            <span className="block text-[#162B3A]">{(real as any).headingLine1 || "UNIQUELY"}</span>
            <span className="block text-[#DB3E59]">{(real as any).headingLine2 || "DELICIOUS"}</span>
          </h2>

          {/* The 3 Steps */}
          <div className="flex flex-col gap-3.5 w-full">
            {[
              { num: "01", label: (real as any).step1 || "Bake It", desc: "Golden crust baked crunchy to perfection" },
              { num: "02", label: (real as any).step2 || "Fill It", desc: "Fresh chilled cream piped inside on order" },
              { num: "03", label: (real as any).step3 || "Serve It", desc: "Served immediately at peak freshness" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3.5 group">
                <span className="w-8 h-8 rounded-full bg-[#162B3A] text-white text-xs font-black flex items-center justify-center shrink-0 group-hover:bg-[#DB3E59] transition-colors">
                  {s.num}
                </span>
                <span className="text-xl sm:text-2xl font-black text-[#162B3A] uppercase tracking-tight group-hover:text-[#DB3E59] transition-colors">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
