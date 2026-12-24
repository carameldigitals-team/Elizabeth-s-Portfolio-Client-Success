/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { EditableText } from "./EditableText";
import { PortfolioData, CaseStudyItem } from "../types";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Film,
  Play,
  X,
} from "lucide-react";

interface CaseStudiesProps {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
  isEditing: boolean;
}

function getEmbedInfo(
  url: string
): { type: "iframe" | "video"; src: string } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)) {
    return { type: "video", src: trimmed };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return { type: "iframe", src: trimmed };
  }

  return null;
}

export function CaseStudies({ data, onChange, isEditing }: CaseStudiesProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const studies = data.caseStudiesList;
  const activeStudy = activeIndex !== null ? studies[activeIndex] : null;

  const updateField = (key: keyof PortfolioData, value: any) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const handleStudyChange = <K extends keyof CaseStudyItem>(
    id: string,
    field: K,
    value: CaseStudyItem[K]
  ) => {
    const updated = studies.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateField("caseStudiesList", updated);
  };

  const handleExecutionStepChange = (
    id: string,
    stepIdx: number,
    value: string
  ) => {
    const updated = studies.map((item) => {
      if (item.id !== id) return item;
      const steps = [...item.execution];
      steps[stepIdx] = value;
      return { ...item, execution: steps };
    });
    updateField("caseStudiesList", updated);
  };

  const openModal = (idx: number) => setActiveIndex(idx);
  const closeModal = () => setActiveIndex(null);

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + studies.length) % studies.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % studies.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "Escape") {
        closeModal();
      } else if (!isTyping && e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + studies.length) % studies.length
        );
      } else if (!isTyping && e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % studies.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, studies.length]);

  const prevStudy =
    activeIndex !== null
      ? studies[(activeIndex - 1 + studies.length) % studies.length]
      : null;
  const nextStudy =
    activeIndex !== null ? studies[(activeIndex + 1) % studies.length] : null;
  const activeEmbed = activeStudy ? getEmbedInfo(activeStudy.videoUrl) : null;

  return (
    <section
      className="bg-navy-dark px-6 md:px-12 lg:px-16 py-24 border-t border-gold/10"
      id="case-studies"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-gold block"></span>
              <span className="text-[11px] font-semibold text-gold tracking-wider">
                Portfolio Case Studies
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-white leading-tight text-balance">
              <EditableText
                value={data.caseStudiesHeading}
                onChange={(val) => updateField("caseStudiesHeading", val)}
                isEditing={isEditing}
              />{" "}
              <span className="text-gold italic font-normal">
                <EditableText
                  value={data.caseStudiesEmphasis}
                  onChange={(val) => updateField("caseStudiesEmphasis", val)}
                  isEditing={isEditing}
                />
              </span>
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm md:text-base text-white/65 leading-relaxed font-sans font-light">
            <EditableText
              value={data.caseStudiesSubheading}
              onChange={(val) => updateField("caseStudiesSubheading", val)}
              isEditing={isEditing}
              type="textarea"
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {studies.map((study, idx) => {
            const imgFailed = Boolean(failedImages[study.id]);
            const hasVideo = Boolean(getEmbedInfo(study.videoUrl));

            return (
              <article
                key={study.id}
                className="group flex flex-col bg-navy/50 border border-gold/12 hover:border-gold/35 transition-colors duration-200 rounded-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => openModal(idx)}
                  className="relative aspect-video w-full overflow-hidden bg-navy-mid text-left focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-[-2px] cursor-pointer"
                  aria-label={`Preview case study: ${study.title}`}
                >
                  {study.thumbnailUrl && !imgFailed ? (
                    <img
                      src={study.thumbnailUrl}
                      alt={`${study.title} video creative cover`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [study.id]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-navy-light to-navy-dark flex flex-col items-center justify-center p-6 text-center">
                      <Film size={28} className="text-gold/60 mb-2" />
                      <span className="font-serif text-lg text-white/85">
                        {study.title}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/20 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-gold tabular-nums">
                      {study.index} / {String(studies.length).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 group-hover:text-gold transition-colors">
                      <Play size={12} className="fill-current" />
                      {hasVideo ? "Watch preview" : "Open case study"}
                    </span>
                  </div>
                </button>

                <div className="flex flex-col flex-1 p-6 md:p-7">
                  <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                    <span>{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{study.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-white leading-snug mb-3">
                    {study.title}
                  </h3>

                  <p className="text-sm text-white/65 leading-relaxed font-sans font-light mb-6 flex-1">
                    {study.summary}
                  </p>

                  <div className="pt-4 border-t border-gold/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openModal(idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-gold-light tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Preview Case Study</span>
                      <ChevronRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gold/10">
          <p className="text-xs md:text-sm text-text-muted font-sans">
            Click any project above to open the preview viewer and step through
            all three case studies in order.
          </p>
          <button
            type="button"
            onClick={() => openModal(0)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-white tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Start Preview Tour</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {activeStudy && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[120] bg-navy-dark/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-navy border border-gold/25 rounded-sm shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-gold/15 bg-navy-dark/70 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold text-gold tabular-nums shrink-0">
                  {activeStudy.index} / {String(studies.length).padStart(2, "0")}
                </span>
                <span className="text-gold/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-text-muted truncate">
                  {activeStudy.category} · {activeStudy.year}
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="text-white/75 hover:text-gold p-2 -mr-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
                aria-label="Close case study preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 md:px-10 py-8 space-y-8">
              <div className="space-y-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-navy-dark border border-gold/15">
                  {activeEmbed ? (
                    activeEmbed.type === "video" ? (
                      <video
                        key={activeEmbed.src}
                        src={activeEmbed.src}
                        controls
                        poster={activeStudy.thumbnailUrl || undefined}
                        className="w-full h-full object-cover bg-black"
                      />
                    ) : (
                      <iframe
                        key={activeEmbed.src}
                        src={activeEmbed.src}
                        title={`${activeStudy.title} video preview`}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )
                  ) : (
                    <>
                      {activeStudy.thumbnailUrl &&
                      !failedImages[activeStudy.id] ? (
                        <img
                          src={activeStudy.thumbnailUrl}
                          alt={`${activeStudy.title} visual preview`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [activeStudy.id]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-navy-light to-navy-dark" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/45 to-navy-dark/20 flex flex-col justify-end p-6 md:p-8">
                        <div className="flex items-center gap-2 text-gold text-xs font-medium mb-1.5">
                          <Film size={14} />
                          <span>Video embed ready</span>
                        </div>
                        <p className="text-xs md:text-sm text-white/80 max-w-xl font-sans font-light">
                          Add your YouTube, Vimeo, Google Drive, or MP4 link for{" "}
                          <strong className="font-medium text-white">
                            {activeStudy.title}
                          </strong>{" "}
                          to play the finished video right inside this viewer.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {isEditing && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 bg-navy-dark/70 border border-gold/20 rounded-sm">
                    <label className="flex flex-col gap-1 text-[11px] text-gold/90">
                      <span>Video URL (YouTube, Vimeo, Drive, or MP4)</span>
                      <input
                        type="text"
                        value={activeStudy.videoUrl}
                        placeholder="https://youtu.be/... or https://drive.google.com/file/d/..."
                        onChange={(e) =>
                          handleStudyChange(
                            activeStudy.id,
                            "videoUrl",
                            e.target.value
                          )
                        }
                        className="bg-navy border border-gold/25 text-white rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-gold"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] text-gold/90">
                      <span>Cover Image URL</span>
                      <input
                        type="text"
                        value={activeStudy.thumbnailUrl}
                        placeholder="Image URL"
                        onChange={(e) =>
                          handleStudyChange(
                            activeStudy.id,
                            "thumbnailUrl",
                            e.target.value
                          )
                        }
                        className="bg-navy border border-gold/25 text-white rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-gold"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="border-b border-gold/12 pb-6">
                <h3
                  id="case-study-modal-title"
                  className="font-serif text-3xl md:text-4xl font-light text-white mb-3 text-balance"
                >
                  <EditableText
                    value={activeStudy.title}
                    onChange={(val) =>
                      handleStudyChange(activeStudy.id, "title", val)
                    }
                    isEditing={isEditing}
                  />
                </h3>
                <p className="text-sm md:text-base text-white/70 leading-relaxed max-w-3xl font-sans font-light">
                  <EditableText
                    value={activeStudy.summary}
                    onChange={(val) =>
                      handleStudyChange(activeStudy.id, "summary", val)
                    }
                    isEditing={isEditing}
                    type="textarea"
                  />
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold text-gold tracking-wider mb-2">
                      The Brief
                    </h4>
                    <p className="text-sm text-white/75 leading-relaxed font-sans font-light">
                      <EditableText
                        value={activeStudy.brief}
                        onChange={(val) =>
                          handleStudyChange(activeStudy.id, "brief", val)
                        }
                        isEditing={isEditing}
                        type="textarea"
                      />
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gold tracking-wider mb-2">
                      Creative Direction
                    </h4>
                    <p className="text-sm text-white/75 leading-relaxed font-sans font-light">
                      <EditableText
                        value={activeStudy.creativeDirection}
                        onChange={(val) =>
                          handleStudyChange(
                            activeStudy.id,
                            "creativeDirection",
                            val
                          )
                        }
                        isEditing={isEditing}
                        type="textarea"
                      />
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold text-gold tracking-wider mb-3">
                      How I Brought the Idea to Life
                    </h4>
                    <ol className="space-y-3">
                      {activeStudy.execution.map((step, stepIdx) => (
                        <li
                          key={stepIdx}
                          className="flex items-start gap-3 text-sm text-white/75 leading-relaxed font-sans font-light"
                        >
                          <span className="font-mono text-xs text-gold tabular-nums pt-0.5 shrink-0">
                            {String(stepIdx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <EditableText
                              value={step}
                              onChange={(val) =>
                                handleExecutionStepChange(
                                  activeStudy.id,
                                  stepIdx,
                                  val
                                )
                              }
                              isEditing={isEditing}
                            />
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-4 border-t border-gold/10 space-y-3">
                    <div>
                      <span className="block text-xs font-semibold text-gold tracking-wider mb-1">
                        Deliverables
                      </span>
                      <p className="text-xs md:text-sm text-text-muted font-sans">
                        <EditableText
                          value={activeStudy.deliverables}
                          onChange={(val) =>
                            handleStudyChange(
                              activeStudy.id,
                              "deliverables",
                              val
                            )
                          }
                          isEditing={isEditing}
                        />
                      </p>
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-gold tracking-wider mb-1">
                        Project Notes &amp; Outcome
                      </span>
                      <p className="text-xs md:text-sm text-white/70 font-sans font-light leading-relaxed">
                        <EditableText
                          value={activeStudy.outcome}
                          onChange={(val) =>
                            handleStudyChange(activeStudy.id, "outcome", val)
                          }
                          isEditing={isEditing}
                          type="textarea"
                        />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gold/15 bg-navy-dark/80 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-2 text-xs text-white/80 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft size={14} />
                  <span>
                    Prev
                    {prevStudy ? (
                      <span className="hidden md:inline text-text-muted">
                        : {prevStudy.title}
                      </span>
                    ) : null}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {studies.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`font-mono text-xs tabular-nums px-1.5 py-0.5 transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? "text-gold border-b border-gold"
                          : "text-text-muted hover:text-white"
                      }`}
                      aria-label={`View case study ${idx + 1}: ${s.title}`}
                    >
                      {s.index}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 text-xs text-white/80 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    Next
                    {nextStudy ? (
                      <span className="hidden md:inline text-text-muted">
                        : {nextStudy.title}
                      </span>
                    ) : null}
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>

              <a
                href="#contact"
                onClick={closeModal}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-xs tracking-wider px-6 py-2.5 transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Discuss a Similar Project</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
