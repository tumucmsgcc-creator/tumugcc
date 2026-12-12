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
    <section className="relative w-full bg-[#F8F4EC] overflow-hidden flex flex-col lg:flex-row lg:min-h-[100dvh]">
      {/* Left Side Photography (approx 62% width on desktop) */}
      <div className="w-full lg:w-[62%] relative min-h-[400px] lg:min-h-[100dvh] overflow-hidden flex-shrink-0">
        <Image
          src="/images/tumu/real_ingredients.png"
          alt="Real Ingredients - Strawberry TUMU explosion"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 62vw"
        />
      </div>

      {/* Right Side Text Content (approx 38% width on desktop) */}
      <div className="w-full lg:w-[38%] relative bg-[#F8F4EC] p-8 sm:p-12 lg:p-10 xl:p-16 2xl:p-20 flex flex-col justify-center items-start">
        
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

        {/* Bottom Right Pink Wedge Corner Accent */}
        <div 
          className="absolute bottom-0 right-0 w-[80%] h-[20%] bg-[#DB3E59] hidden lg:block z-20 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </div>
    </section>
  );
}
