"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getSiteContent } from "@/lib/cms";
import { supabase } from "@/lib/supabase";

export default function Footer() {
  const [content, setContent] = useState(getSiteContent());

  useEffect(() => {
    if (supabase) {
      supabase
        .from("cms_data")
        .select("value")
        .eq("key", "content")
        .maybeSingle()
        .then(({ data }) => {
          if (data?.value) setContent(data.value);
        });
    } else {
      fetch("/api/cms")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.content) setContent(data.content);
        })
        .catch(() => {});
    }
  }, []);

  const general = content?.general || {
    description: "Japan's viral snack sensation – golden and crispy on the outside, with chilled, creamy perfection on the inside",
    instagramUrl: "https://instagram.com/tumu_uae",
    facebookUrl: "https://facebook.com/tumuae",
    tiktokUrl: "https://tiktok.com/@tumu_uae",
    copyrightText: "© 2026 TUMU UAE. All rights reserved."
  };

  return (
    <footer className="w-full bg-[#F8F4EC] border-t border-[#162B3A]/10 pt-16 pb-12">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#162B3A]/10">
          {/* Brand Logo Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link href="/" className="flex flex-col items-start mb-3 overflow-hidden group">
              <Image
                src="/images/tumu-logo-final.png"
                alt="TUMU Crisp & Cream Logo"
                width={200}
                height={250}
                className="object-contain h-[75px] sm:h-[85px] w-auto mb-3 group-hover:scale-105 transition-transform duration-200"
                priority
              />
            </Link>
            <p className="text-xs text-[#162B3A]/70 font-medium max-w-[220px]">
              {general.description}
            </p>
          </div>

          {/* EXPLORE (2 cols) - Dedicated SEO Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#162B3A] mb-4">
              EXPLORE
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-semibold text-[#162B3A]">
              <li>
                <Link href="/" className="hover:text-[#DB3E59] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/flavours" className="hover:text-[#DB3E59] transition-colors">
                  Our Flavours
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-[#DB3E59] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#DB3E59] transition-colors">
                  Store Locations
                </Link>
              </li>
              <li>
                <Link href="/franchise" className="hover:text-[#DB3E59] transition-colors">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          {/* HELP & INFO (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#162B3A] mb-4">
              HELP &amp; INFO
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-semibold text-[#162B3A]">
              <li>
                <Link href="/faq" className="hover:text-[#DB3E59] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#DB3E59] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:text-[#DB3E59] transition-colors">
                  Events &amp; Catering
                </Link>
              </li>
            </ul>
          </div>

          {/* FOLLOW (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#162B3A] mb-4">
              FOLLOW
            </h4>
            <div className="flex items-center gap-3">
              {general.instagramUrl && (
                <a
                  href={general.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="w-10 h-10 rounded-full bg-white border border-[#162B3A]/10 flex items-center justify-center text-[#162B3A] hover:bg-[#DB3E59] hover:text-white hover:border-[#DB3E59] transition-all shadow-sm hover:scale-110"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
              {general.facebookUrl && (
                <a
                  href={general.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="w-10 h-10 rounded-full bg-white border border-[#162B3A]/10 flex items-center justify-center text-[#162B3A] hover:bg-[#DB3E59] hover:text-white hover:border-[#DB3E59] transition-all shadow-sm hover:scale-110"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              {(general as any).tiktokUrl && (
                <a
                  href={(general as any).tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="w-10 h-10 rounded-full bg-white border border-[#162B3A]/10 flex items-center justify-center text-[#162B3A] hover:bg-[#DB3E59] hover:text-white hover:border-[#DB3E59] transition-all shadow-sm hover:scale-110"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#162B3A]/70">
          <div>{general.copyrightText}</div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#DB3E59] transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-[#DB3E59] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
