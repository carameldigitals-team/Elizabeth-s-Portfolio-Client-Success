/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { EditableText } from "./EditableText";
import { PortfolioData } from "../types";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
  isEditing: boolean;
}

export function Header({ data, onChange, isEditing }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const updateField = (key: keyof PortfolioData, value: any) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const isExternal = /^https?:\/\//i.test(data.headerCtaLink);

  return (
    <nav className="fixed top-0 left-0 w-full z-100 bg-navy/92 backdrop-blur-md border-b border-gold/15 px-6 md:px-12 lg:px-16 py-4 flex items-center justify-between gap-8 animate-fadeDown">
      <a href="#" className="whitespace-nowrap shrink-0 flex items-center gap-3">
        <EditableText
          value={data.ownerName}
          onChange={(val) => updateField("ownerName", val)}
          isEditing={isEditing}
          className="font-serif text-lg md:text-xl font-semibold text-gold tracking-wide whitespace-nowrap"
        />
        {isEditing && (
          <span className="block text-[10px] text-gold/60 font-mono">
            [Editable Brand Name]
          </span>
        )}
      </a>

      <ul className="hidden md:flex items-center gap-7">
        <li>
          <a
            href="#about"
            className="text-white/75 hover:text-gold text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-gold/60"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#video-creatives"
            className="text-white/75 hover:text-gold text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-gold/60"
          >
            Production
          </a>
        </li>
        <li>
          <a
            href="#case-studies"
            className="text-white/75 hover:text-gold text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-gold/60"
          >
            Case Studies
          </a>
        </li>
        <li>
          <a
            href="#speaking"
            className="text-white/75 hover:text-gold text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-gold/60"
          >
            Speaking
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="text-white/75 hover:text-gold text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-gold/60"
          >
            Contact
          </a>
        </li>
      </ul>

      <div className="hidden md:flex items-center gap-4 shrink-0">
        {isEditing ? (
          <div className="flex flex-col gap-1 items-end bg-navy-light/60 p-2 rounded border border-gold/20">
            <span className="text-[9px] text-gold/70 font-mono">CTA Button link</span>
            <input
              type="text"
              className="bg-navy-dark text-white text-xs px-2 py-1 rounded border border-gold/30 w-44"
              value={data.headerCtaLink}
              onChange={(e) => updateField("headerCtaLink", e.target.value)}
              placeholder="Button Link URL"
            />
            <span className="text-[9px] text-gold/70 font-mono mt-1">CTA Button text</span>
            <EditableText
              value={data.headerCtaText}
              onChange={(val) => updateField("headerCtaText", val)}
              isEditing={true}
              className="text-navy bg-gold font-semibold text-xs py-1 px-3 rounded"
            />
          </div>
        ) : (
          <a
            href={data.headerCtaLink}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="border border-gold text-gold font-medium px-5 py-2 text-xs tracking-wider transition-colors duration-200 hover:bg-gold hover:text-navy whitespace-nowrap shrink-0"
          >
            {data.headerCtaText}
          </a>
        )}
      </div>

      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-white/90 hover:text-gold focus:outline-none p-2 -mr-2"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-navy border-b border-gold/25 py-6 px-8 flex flex-col gap-6 md:hidden animate-fadeIn shadow-2xl z-50">
          <ul className="flex flex-col gap-4">
            <li>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#video-creatives"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Production
              </a>
            </li>
            <li>
              <a
                href="#case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Case Studies
              </a>
            </li>
            <li>
              <a
                href="#speaking"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Speaking
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wider block"
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="pt-4 border-t border-gold/10">
            {isEditing ? (
              <div className="flex flex-col gap-2 bg-navy-mid/60 p-3 rounded">
                <input
                  type="text"
                  className="bg-navy-dark text-white text-xs p-2 rounded border border-gold/30 w-full"
                  value={data.headerCtaLink}
                  onChange={(e) => updateField("headerCtaLink", e.target.value)}
                />
                <EditableText
                  value={data.headerCtaText}
                  onChange={(val) => updateField("headerCtaText", val)}
                  isEditing={true}
                  className="text-center font-bold text-xs"
                />
              </div>
            ) : (
              <a
                href={data.headerCtaLink}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center border border-gold text-gold font-semibold py-3 px-4 text-xs tracking-wider hover:bg-gold hover:text-navy transition-colors"
              >
                {data.headerCtaText}
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
