"use client";

import { useEffect, useRef, useState } from "react";
import { SHOWCASE_PROJECTS } from "@/data/projects";

/**
 * Interactive 5-project click-driven showcase (`tabs-tour` + Video Reel / System UI switcher).
 * Plays only the selected project's muted loop when Video Reel is active on desktop;
 * visitors can switch cleanly to high-resolution architecture UI proof stills at any time.
 */
export function ProjectShowcase() {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_PROJECTS[0].id);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [mediaMode, setMediaMode] = useState<"video" | "photo">("video");
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqPhone = window.matchMedia("(max-width: 639px)");
    const allowMotion =
      !mqReduced.matches &&
      !mqPhone.matches &&
      mediaMode === "video" &&
      document.documentElement.dataset.motion !== "off";

    for (const proj of SHOWCASE_PROJECTS) {
      const vid = videoRefs.current[proj.id];
      if (!vid) continue;
      if (proj.id === activeId && allowMotion && !isPaused) {
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      } else {
        if (!vid.paused) vid.pause();
        if (proj.id !== activeId && vid.currentTime > 0) {
          try {
            vid.currentTime = 0;
          } catch {}
        }
      }
    }
  }, [activeId, isPaused, mediaMode]);

  const activeProject =
    SHOWCASE_PROJECTS.find((p) => p.id === activeId) ?? SHOWCASE_PROJECTS[0];

  return (
    <section
      className="section"
      id="showcase"
      aria-labelledby="showcase-h"
    >
      <div className="wrap">
        <div className="grid grid--top showcase-grid">
          <div className="span-5 showcase-left">
            <div className="section-head">
              <h2 id="showcase-h">Systems shipped across edge and cloud</h2>
              <p>
                Switch between motion demo reels and architecture UI captures
                across production telematics, zero-trust edge clusters, and CQRS
                ingestion cores.
              </p>
            </div>

            <div
              className="tabs m-has-ind"
              role="tablist"
              aria-label="Shipped engineering systems"
            >
              {SHOWCASE_PROJECTS.map((proj) => {
                const selected = proj.id === activeId;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    id={`tab-${proj.id}`}
                    className="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${proj.id} screen-${proj.id}`}
                    onClick={() => {
                      setActiveId(proj.id);
                      setIsPaused(false);
                    }}
                  >
                    {proj.tabLabel}
                  </button>
                );
              })}
            </div>

            {SHOWCASE_PROJECTS.map((proj) => {
              const selected = proj.id === activeId;
              return (
                <div
                  key={proj.id}
                  id={`panel-${proj.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${proj.id}`}
                  hidden={!selected}
                  className="showcase-panel"
                >
                  <p className="showcase-summary">{proj.summary}</p>
                  <ul className="showcase-specs">
                    {proj.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <p className="showcase-action">
                    <a
                      className="link"
                      href={proj.ctaHref}
                      target={proj.external ? "_blank" : undefined}
                      rel={proj.external ? "noopener noreferrer" : undefined}
                    >
                      {proj.ctaLabel}
                    </a>
                  </p>
                </div>
              );
            })}
          </div>

          <div
            className="frame frame--split span-6 start-7 showcase-frame"
            data-ui-pause-host=""
            data-media-mode={mediaMode}
          >
            <div className="showcase-mode" role="group" aria-label="Media view">
              <button
                type="button"
                className="showcase-mode__btn"
                aria-pressed={mediaMode === "video"}
                onClick={() => setMediaMode("video")}
              >
                Video reel
              </button>
              <button
                type="button"
                className="showcase-mode__btn"
                aria-pressed={mediaMode === "photo"}
                onClick={() => setMediaMode("photo")}
              >
                System UI
              </button>
            </div>

            {SHOWCASE_PROJECTS.map((proj, idx) => {
              const selected = proj.id === activeId;
              const showingPhoto = mediaMode === "photo";
              return (
                <div
                  key={proj.id}
                  id={`screen-${proj.id}`}
                  className="showcase-slot"
                  hidden={!selected}
                >
                  <img
                    className="frame__img showcase-poster"
                    src={showingPhoto ? proj.proofSrc : proj.posterSrc}
                    alt={showingPhoto ? proj.proofAlt : proj.posterAlt}
                    width={proj.posterWidth}
                    height={proj.posterHeight}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    data-source="client"
                  />
                  {!showingPhoto && (
                    <video
                      ref={(el) => {
                        videoRefs.current[proj.id] = el;
                      }}
                      className="frame__img showcase-video"
                      src={proj.videoSrc}
                      poster={proj.posterSrc}
                      width={proj.posterWidth}
                      height={proj.posterHeight}
                      muted
                      loop
                      playsInline
                      preload={idx === 0 ? "metadata" : "none"}
                      aria-label={`${proj.title} demo reel`}
                    />
                  )}
                </div>
              );
            })}

            {mediaMode === "video" && (
              <button
                type="button"
                className="loop-pause showcase-pause"
                aria-label={
                  isPaused
                    ? `Play ${activeProject.tabLabel} reel`
                    : `Pause ${activeProject.tabLabel} reel`
                }
                aria-pressed={isPaused}
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? (
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M3 2.2v7.6L9.5 6z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M2.8 2.2h2.2v7.6H2.8zm4.2 0h2.2v7.6H7z" fill="currentColor" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
