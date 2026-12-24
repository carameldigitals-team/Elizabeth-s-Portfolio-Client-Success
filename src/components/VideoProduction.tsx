/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { EditableText } from "./EditableText";
import { PortfolioData, ProductionPillarItem } from "../types";
import { Film, ArrowRight } from "lucide-react";

interface VideoProductionProps {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
  isEditing: boolean;
}

export function VideoProduction({ data, onChange, isEditing }: VideoProductionProps) {
  const updateField = (key: keyof PortfolioData, value: any) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const handlePillarChange = (
    id: string,
    field: keyof ProductionPillarItem,
    val: string
  ) => {
    const updatedPillars = data.productionPillars.map((pillar) => {
      if (pillar.id === id) {
        return { ...pillar, [field]: val };
      }
      return pillar;
    });
    updateField("productionPillars", updatedPillars);
  };

  const isExternalLink = (url: string) => /^https?:\/\//i.test(url);

  return (
    <section
      className="bg-gradient-to-br from-navy-light to-navy px-6 md:px-12 lg:px-16 py-24 relative overflow-hidden border-t border-gold/10"
      id="video-creatives"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch relative z-10">
        {/* Left Side: AI Video Production Audience Pillars */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-[1px] bg-gold block"></span>
            <span className="text-[11px] font-semibold text-gold tracking-wider">
              AI Video Production Suite
            </span>
          </div>

          <h2 className="font-serif text-3xl md:text-5xl font-light text-white leading-tight mb-3 text-balance">
            <EditableText
              value={data.productionHeading}
              onChange={(val) => updateField("productionHeading", val)}
              isEditing={isEditing}
            />{" "}
            <span className="text-gold italic font-normal">
              <EditableText
                value={data.productionEmphasis}
                onChange={(val) => updateField("productionEmphasis", val)}
                isEditing={isEditing}
              />
            </span>
          </h2>

          <p className="font-serif text-lg md:text-2xl font-light text-white/80 mb-8">
            <EditableText
              value={data.productionSubheading}
              onChange={(val) => updateField("productionSubheading", val)}
              isEditing={isEditing}
            />
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
            {data.productionPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col gap-2.5 p-6 bg-white/[0.03] hover:bg-gold/[0.05] border border-gold/15 hover:border-gold/35 transition-colors duration-200 rounded-sm"
              >
                <span className="font-mono text-xs font-semibold text-gold tabular-nums tracking-wider">
                  <EditableText
                    value={pillar.index}
                    onChange={(val) => handlePillarChange(pillar.id, "index", val)}
                    isEditing={isEditing}
                  />
                </span>

                <h4 className="text-base font-semibold text-white tracking-wide">
                  <EditableText
                    value={pillar.title}
                    onChange={(val) => handlePillarChange(pillar.id, "title", val)}
                    isEditing={isEditing}
                  />
                </h4>

                <p className="text-xs md:text-sm text-text-muted leading-relaxed font-sans font-light">
                  <EditableText
                    value={pillar.desc}
                    onChange={(val) => handlePillarChange(pillar.id, "desc", val)}
                    isEditing={isEditing}
                    type="textarea"
                  />
                </p>
              </div>
            ))}
          </div>

          <a
            href="#case-studies"
            className="inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-white mt-6 font-sans transition-colors self-start"
          >
            <span>Preview the three video case studies below</span>
            <ArrowRight size={13} />
          </a>
        </div>

        {/* Right Side: Client Booking / Discovery Card */}
        <div className="lg:col-span-5 flex">
          <div className="bg-gold/[0.06] border border-gold/25 p-8 md:p-12 text-center relative rounded-sm flex flex-col justify-center items-center w-full">
            <p className="font-serif text-xs font-semibold tracking-wider text-gold mb-4">
              <EditableText
                value={data.productionCtaLabel}
                onChange={(val) => updateField("productionCtaLabel", val)}
                isEditing={isEditing}
              />
            </p>

            <h3 className="font-serif text-2xl md:text-3xl font-light text-white leading-snug mb-4 text-balance">
              <EditableText
                value={data.productionCtaTitle}
                onChange={(val) => updateField("productionCtaTitle", val)}
                isEditing={isEditing}
              />
            </h3>

            <p className="text-sm text-text-muted leading-relaxed mb-8 max-w-sm">
              <EditableText
                value={data.productionCtaSub}
                onChange={(val) => updateField("productionCtaSub", val)}
                isEditing={isEditing}
                type="textarea"
              />
            </p>

            <div className="w-full flex flex-col items-center">
              {isEditing ? (
                <div className="bg-navy p-3 border border-gold/40 rounded w-full text-left flex flex-col gap-1.5 mb-4">
                  <span className="text-[10px] text-gold/70 font-mono">
                    Target Link URL:
                  </span>
                  <input
                    type="text"
                    className="bg-navy-dark text-white text-xs p-2 rounded border border-gold/30 w-full"
                    value={data.productionCtaLink}
                    onChange={(e) =>
                      updateField("productionCtaLink", e.target.value)
                    }
                  />
                  <span className="text-[10px] text-gold/70 font-mono mt-1">
                    Button Text:
                  </span>
                  <EditableText
                    value={data.productionCtaBtnText}
                    onChange={(val) => updateField("productionCtaBtnText", val)}
                    isEditing={true}
                    className="text-navy text-xs font-bold leading-normal bg-gold text-center py-1 rounded"
                  />
                </div>
              ) : (
                <a
                  href={data.productionCtaLink}
                  target={isExternalLink(data.productionCtaLink) ? "_blank" : undefined}
                  rel={
                    isExternalLink(data.productionCtaLink)
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-xs tracking-wider px-8 py-4 mb-4 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(201,168,76,0.3)] select-none whitespace-nowrap"
                  style={{
                    clipPath:
                      "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                  }}
                >
                  <span>{data.productionCtaBtnText}</span>
                  {!data.productionCtaBtnText.includes("→") && (
                    <ArrowRight size={14} />
                  )}
                </a>
              )}
            </div>

            <p className="text-xs text-text-muted font-light mt-4 flex items-center justify-center gap-1.5">
              <Film size={13} className="text-gold/80 shrink-0" />
              <span>
                <EditableText
                  value={data.productionCtaNote}
                  onChange={(val) => updateField("productionCtaNote", val)}
                  isEditing={isEditing}
                />
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
