import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nayan Moni Hazarika — IoT & Connected Vehicle Backend Engineer",
  description:
    "IoT and connected vehicle backend engineer (5–6 years onsite) scaling AWS telematics for 100K+ active vehicles at 99.9% SLA, Sparkplug B mTLS/X.509 PKI gateways, and 5,000+ msg/s MQTT/Kafka CQRS pipelines.",
};

const BRAND_AND_PAGE_CSS = `
:root {
  --p-bg: #0e0f11; --p-surface: #16171a; --p-ink: #edeef0; --p-muted: #8a8f98;
  --p-accent: #edeef0; --p-accent-ink: #0e0f11; --p-action: #edeef0; --p-action-ink: #0e0f11;
  --p-inv-bg: #edeef0; --p-inv-surface: #dbdcde; --p-inv-ink: #0e0f11; --p-inv-muted: #58595c;
  --p-inv-accent: #0e0f11; --p-inv-accent-ink: #edeef0; --p-inv-action: #0e0f11; --p-inv-action-ink: #edeef0;
  --font-display: "IBM Plex Sans", system-ui, sans-serif;
  --font-text: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
  --ly-scale: 0.98;
}

/* Keep system.css 100svh top-aligned section rhythm when using backgrounds.css grounds */
html[data-type] main > section.section[class*="bg-"] {
  display: block;
  padding: var(--padt) 0 calc(var(--padb) + var(--bar));
  height: calc(var(--h, 1) * 100svh);
  min-height: calc(var(--h, 1) * 100svh);
}
@media (min-width: 640px) and (max-width: 1279px) {
  html[data-type] main > section.section[class*="bg-"] {
    display: flex;
    flex-direction: column;
    height: auto;
    min-height: calc(var(--h, 1) * 100svh);
  }
}
@media (max-width: 639px) {
  html[data-type] main > section.section[class*="bg-"] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 1fr;
    grid-auto-rows: auto;
    height: auto;
    min-height: calc(var(--hm, var(--h, 1)) * 100lvh);
  }
}

/* Marcus · Book a Shoot inspired primary CTA (sharp rectangular light button with dark arrow square) */
.btn--primary {
  background: var(--p-ink);
  color: var(--p-bg);
  border-radius: 2px;
  padding: 0 5px 0 18px;
  gap: 14px;
  font-weight: 500;
}
.btn--primary:hover {
  background: color-mix(in oklab, var(--p-ink) 88%, var(--p-bg));
}
.btn--primary > .m-arrow {
  width: 34px;
  height: 34px;
  padding: 10px;
  margin-right: 0;
  border-radius: 2px;
  background: var(--p-bg);
  color: var(--p-ink);
  box-sizing: border-box;
}
@media (max-width: 639px) {
  .nav__bar { gap: 6px; }
  .nav__logo { font-size: 15px; }
  .nav__actions .btn--primary {
    padding: 0 4px 0 10px;
    gap: 6px;
    font-size: 13px;
  }
  .nav__actions .btn--primary > .m-arrow {
    width: 24px;
    height: 24px;
    padding: 5px;
  }
}
@media (max-width: 379px) {
  .nav:not(.is-open) .nav__actions { display: none; }
  .nav:not(.is-open) .nav__toggle { margin-left: auto; }
}

/* Hero collage (Tracewood dark spatial ground + live telemetry window + 3-step result note) */
.hero--collage .hero__art {
  background:
    radial-gradient(65% 55% at 22% 14%, rgba(237, 238, 240, 0.08), transparent 70%),
    radial-gradient(55% 50% at 88% 92%, rgba(138, 143, 152, 0.14), transparent 72%),
    #141619;
  border: 1px solid var(--line);
}
.hero__art > .ly-piece--note {
  left: var(--s-6);
  bottom: var(--s-6);
  width: 300px;
  z-index: 2;
}
.hero__proof {
  font-size: var(--t-small);
  color: color-mix(in oklab, var(--ink) 86%, var(--bg));
}

/* Dark window & note card inside hero collage */
.d-win {
  background: #141619;
  color: #edeef0;
  border-radius: 10px;
  overflow: hidden;
  font: 400 14px/1.4 var(--font-text);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.09), 0 30px 70px -30px rgba(0, 0, 0, 0.85);
  text-align: left;
}
.d-win__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 13px;
  color: #9aa0a8;
  font-family: var(--font-mono);
}
.d-win__dots { display: flex; gap: 6px; }
.d-win__dots i { width: 10px; height: 10px; border-radius: 50%; background: #2f333a; }
.d-win__body { display: grid; grid-template-columns: 152px 1fr; min-height: 430px; }
.d-side {
  padding: 14px 10px;
  border-right: 1px solid rgba(255, 255, 255, 0.07);
  display: grid;
  align-content: start;
  gap: 2px;
  font-size: 13px;
  color: #9aa0a8;
}
.d-side > span { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 8px; border-radius: 5px; }
.d-side > span.is-on { background: rgba(255, 255, 255, 0.08); color: #edeef0; font-weight: 500; }
.d-side > span i { width: 12px; height: 12px; border-radius: 3px; background: currentColor; opacity: 0.35; flex: none; }
.d-side .d-side__label { font-size: 12px; color: #70757d; height: 24px; margin-top: 8px; font-family: var(--font-mono); }
.d-main { padding: 16px 18px; padding-right: var(--ly-cut-room); display: grid; align-content: start; gap: 12px; min-width: 0; }
.d-main__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.d-main__head h4 { font: 500 15px/1.2 var(--font-text); margin: 0; color: #edeef0; }
.d-btn { display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 4px; background: #edeef0; color: #0e0f11; font-size: 13px; font-weight: 500; }
.d-tabs { display: flex; gap: 4px; font-size: 13px; }
.d-tabs span { padding: 4px 10px; border-radius: 99px; color: #8a8f98; }
.d-tabs span.is-on { background: rgba(255, 255, 255, 0.08); color: #edeef0; font-weight: 500; }
.d-rows { display: grid; border-top: 1px solid rgba(255, 255, 255, 0.08); }
.d-row {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 64px 92px;
  align-items: center;
  gap: 12px;
  padding: 9px 2px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 13px;
}
.d-thumb {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: #202328;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 11px;
  color: #edeef0;
}
.d-row b { display: block; font-weight: 500; color: #edeef0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.d-row small { color: #8a8f98; font-size: 12px; font-family: var(--font-mono); }
.d-row .num { text-align: right; font-variant-numeric: tabular-nums; font-family: var(--font-mono); color: #cfd3d9; }
.d-chip {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(56, 189, 134, 0.14);
  color: #6ee7b7;
  white-space: nowrap;
}
.d-chip::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.d-chip--warn { background: rgba(245, 158, 11, 0.16); color: #fcd34d; }

.d-card {
  background: #edeef0;
  color: #0e0f11;
  border-radius: 8px;
  padding: 14px 16px;
  font: 400 14px/1.4 var(--font-text);
  text-align: left;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 18px 44px -20px rgba(0, 0, 0, 0.65);
}
.d-card h5 { margin: 0; font: 600 14px/1.3 var(--font-text); color: #0e0f11; }
.d-card__row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
.d-card__row .d-chip { background: #e3e5e8; color: #0e0f11; }
.d-note__line { display: flex; align-items: center; gap: 10px; padding: 7px 0; font-size: 13px; color: #34383f; border-top: 1px solid rgba(0, 0, 0, 0.08); }
.d-note__line:first-of-type { border-top: 0; }
.d-note__line i {
  width: 18px; height: 18px; border-radius: 50%; flex: none;
  display: grid; place-items: center; background: #0e0f11; color: #edeef0;
  font-style: normal; font-size: 12px; font-weight: 600;
}
.d-note__line b { font-weight: 600; color: #0e0f11; }

@media (max-width: 1023px) {
  .hero__art > .ly-piece--note { left: var(--s-4); bottom: var(--s-4); width: 270px; }
}
@media (max-width: 639px) {
  .d-win__bar { height: 32px; font-size: 12px; gap: 8px; }
  .d-win__body { grid-template-columns: 1fr; min-height: 0; }
  .d-side, .d-tabs { display: none; }
  .d-main { padding: 10px var(--ly-cut-room) 10px 12px; gap: 6px; }
  .d-row { grid-template-columns: 32px minmax(0, 1fr) 88px; padding: 6px 2px; }
  .d-row:nth-child(n+3) { display: none; }
  .d-row .num { display: none; }
}

/* Section 2: app-frame (Architecture & Audit Console) */
#architecture .ui-avatar {
  background: #252a32;
  color: #edeef0;
}
#architecture .app.ui {
  --u-bg: var(--surface);
  --u-surface: var(--bg);
  --u-ink: var(--ink);
  --u-muted: var(--muted);
  --u-accent: var(--ink);
  --u-accent-ink: var(--bg);
  --u-line: var(--line);
  --u-border: var(--line-strong);
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  margin-top: var(--s-5);
  background: var(--u-bg);
  border: 1px solid var(--u-border);
  border-radius: var(--u-r);
  box-shadow: var(--u-shadow);
  min-height: 430px;
}
#architecture .app.ui > .app__pane { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
#architecture .app.ui > .app__pane + .app__pane { border-left: 1px solid var(--u-line); }
#architecture .app.ui > .app__pane > .ui-panel { width: 100%; border: 0; border-radius: 0; box-shadow: none; }
#architecture .app.ui > .app__pane::after {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: 64px;
  background: linear-gradient(transparent, var(--u-bg));
  pointer-events: none;
}
@media (min-width: 1024px) and (max-width: 1279px) {
  #architecture .app.ui { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); min-height: 390px; }
}
@media (max-width: 1023px) {
  #architecture .app.ui { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); min-height: 520px; }
  #architecture .app.ui > .app__pane--list { max-height: 252px; }
  #architecture .app.ui > .app__pane--list::after { display: none; }
  #architecture .app.ui .ui-win__side { display: none; }
  #architecture .app.ui .ui-win__body { grid-template-columns: minmax(0, 1fr); }
  #architecture .app.ui > .app__pane + .app__pane { border-left: 0; border-top: 1px solid var(--u-line); }
}
@media (max-width: 639px) {
  #architecture { --padt: 64px; --padb: 48px; height: auto; min-height: 100lvh; }
  #architecture .t-lead { font-size: var(--t-body); line-height: 1.45; }
  #architecture .app.ui { grid-template-rows: minmax(0, 1fr); min-height: 0; flex: 1 1 0; height: 410px; margin-top: var(--s-4); }
  #architecture .app.ui > .app__pane--list { display: none; }
  #architecture .app.ui > .app__pane + .app__pane { border-top: 0; }
  #architecture .ui-diff__head, #architecture .ui-diff__hunk { padding-inline: 12px; }
  #architecture .ui-diff__ln { padding-block: 2px; }
}

/* Section 3: Interactive 5-Project Showcase (tabs-tour) */
#showcase .showcase-grid { align-items: start; }
#showcase .showcase-left { display: flex; flex-direction: column; }
#showcase .tabs { margin-top: var(--s-6); }
#showcase .showcase-panel { margin-top: var(--s-6); display: grid; gap: var(--s-4); }
#showcase .showcase-panel[hidden] { display: none; }
#showcase .showcase-summary { font-size: var(--t-lead); line-height: 1.5; color: var(--ink); max-width: 44ch; }
#showcase .showcase-specs {
  list-style: none; margin: 0; padding: var(--s-2) 0;
  display: grid; gap: var(--s-2);
  font-family: var(--font-mono); font-size: var(--t-small); color: var(--muted);
}
#showcase .showcase-action { margin-top: var(--s-2); }
#showcase .showcase-action .link { min-height: 44px; display: inline-flex; align-items: center; }
html[data-type] #showcase .showcase-frame {
  --ratio: 56.25%;
  aspect-ratio: 16 / 9;
  padding: 0;
  align-self: start;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  overflow: hidden;
}
#showcase .showcase-slot { position: absolute; inset: 0; width: 100%; height: 100%; }
#showcase .showcase-slot[hidden] { display: none; }
#showcase .showcase-slot > .frame__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
#showcase .showcase-poster { z-index: 1; }
#showcase .showcase-video { z-index: 2; }
#showcase .showcase-mode {
  position: absolute; left: 12px; bottom: 12px; z-index: 4;
  display: inline-flex; gap: 2px; padding: 3px;
  border-radius: 999px; border: 1px solid var(--line-strong);
  background: rgba(14, 15, 17, 0.86); backdrop-filter: blur(8px);
}
#showcase .showcase-mode__btn {
  border: 0; border-radius: 999px; padding: 5px 12px;
  font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--ink); background: transparent; cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
#showcase .showcase-mode__btn[aria-pressed="true"] {
  background: var(--p-ink); color: var(--p-bg);
}
#showcase .showcase-pause {
  position: absolute; right: 12px; bottom: 12px; z-index: 4;
  width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--line-strong);
  background: color-mix(in oklab, var(--bg) 82%, transparent); color: var(--ink);
  display: grid; place-items: center; cursor: pointer;
}

/* Section: ThreeUI Working Volumes bookshelf showcase (#shelf) */
#shelf .wrap { display: flex; flex-direction: column; height: 100%; }
#shelf .shelf-head { margin-bottom: var(--s-4); }
.shader-frame--shelf {
  position: relative;
  flex: 1 1 0;
  width: 100%;
  min-height: 490px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  overflow: hidden;
  background: #171a24;
}
.shader-frame--shelf > .landing-page-frame {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 490px;
}
@media (max-width: 1023px) {
  #shelf { --padt: 88px; --padb: 48px; }
  .shader-frame--shelf,
  .shader-frame--shelf > .landing-page-frame { min-height: 480px; }
}
@media (max-width: 639px) {
  #shelf { --padt: 64px; --padb: 28px; height: 100lvh; min-height: 100lvh; }
  #shelf .shelf-head { margin-bottom: var(--s-3); }
  #shelf .shelf-head .t-lead { font-size: var(--t-small); line-height: 1.4; }
  .shader-frame--shelf,
  .shader-frame--shelf > .landing-page-frame { flex: 1 1 0; min-height: 360px; height: 100%; }
}

/* Uniform UI proof image fit inside #projects open cards */
#projects .proj-proof__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
@media (max-width: 1023px) {
  #showcase { --padt: 88px; --padb: 48px; }
  #showcase .showcase-grid { row-gap: var(--s-6); }
}
@media (max-width: 639px) {
  #showcase { --padt: 64px; --padb: 32px; height: auto; min-height: 100lvh; }
  #showcase .showcase-grid { row-gap: var(--s-4); }
  #showcase .tabs { margin-top: var(--s-4); gap: 6px; }
  #showcase .tab { font-size: 13px; padding: 6px 11px; }
  #showcase .showcase-panel { margin-top: var(--s-3); gap: var(--s-2); }
  #showcase .showcase-summary { font-size: var(--t-body); line-height: 1.5; }
  #showcase .showcase-specs { display: none; }
  html[data-type] #showcase .showcase-frame { --ratio: 56.25%; aspect-ratio: 16 / 9; }
  #showcase .showcase-mode { gap: 4px; }
  #showcase .showcase-mode__btn { min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; }
  #showcase .showcase-video, #showcase .showcase-pause { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  #showcase .showcase-video, #showcase .showcase-pause { display: none; }
}

/* Section 4: Projects 3-up cards */
#projects .open-cards > .card { grid-column: 1 / -1; }
#projects .open-cards .panel { --p-h: 212px; height: var(--p-h); flex: none; }
#projects .open-cards .card > .panel--flush { margin-top: 20px; }
#projects .open-cards .stage > .at-rise { --ax: 20px; --ay: 24px; --fit-max: 340px; }
#projects .card__link { min-height: 44px; margin-top: 8px; }
#projects .ui-pipe__step.is-run .ui-pipe__ico::after { animation-duration: 3.2s; }
@media (min-width: 1024px), (hover: hover) and (pointer: fine) {
  html:not([data-motion="off"]) #projects .open-cards > .card:hover {
    transform: translateY(-2px);
    border-color: color-mix(in oklab, var(--ink) 18%, transparent);
    box-shadow: inset 0 1px 0 var(--c-hi, transparent), 0 1px 2px rgb(0 0 0 / .06), 0 14px 32px -18px rgba(0, 0, 0, 0.55);
    transition-duration: 180ms;
  }
}
@media (min-width: 1024px) {
  #projects .open-cards > .card { grid-column: auto / span 4; }
}
@media (min-width: 640px) and (max-width: 1023px) {
  #projects .open-cards > .card {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-auto-rows: min-content;
    column-gap: var(--s-6);
    align-content: start;
  }
  #projects .open-cards > .card > :not(.panel) { grid-column: 1; }
  #projects .open-cards > .card > .panel {
    grid-column: 2;
    grid-row: 1 / span 4;
    --p-h: 210px;
    margin: 0;
  }
}
@media (max-width: 639px) {
  #projects { --hm: 2; --padt: 68px; --padb: 24px; }
  #projects .open-cards { gap: var(--s-4); }
  #projects .open-cards .card { --c-pad: 16px; gap: var(--s-2); }
  #projects .open-cards .card > .panel--flush { margin-top: var(--s-3); }
  #projects .open-cards .panel { --p-h: 196px; height: 196px; }
  #projects .open-cards .stage { --fade-h: 32px; }
  #projects .stage > .at-rise { --ay-sm: 12px; }
}

/* Section 4: Impact statement + diagram frame */
#projects [data-dg-still] .dg-node,
#impact .dg-node {
  transition-property: opacity;
  transition-duration: 220ms;
}
#impact .frame--diagram {
  margin-top: var(--s-6);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  overflow: hidden;
  display: grid;
}
#impact .frame--diagram > .dg {
  width: 100%;
  height: 100%;
}

/* Section 5: Trajectory ledger + stack list frame */
#trajectory .rows {
  display: grid;
  gap: var(--s-6);
  margin-top: var(--s-6);
}
#trajectory .rows__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--s-1);
}
#trajectory .rows__meta {
  font-family: var(--font-mono);
  font-size: var(--t-small);
  color: var(--muted);
}
#trajectory .rows__body h3 {
  font-family: var(--font-text);
  font-size: var(--t-card);
  font-weight: 500;
  color: var(--ink);
  margin-bottom: 4px;
}
#trajectory .rows__body p {
  font-size: var(--t-body);
  color: var(--ink);
  line-height: 1.5;
}
#trajectory .stack-frame {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  text-align: left;
  padding: var(--s-6);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  height: auto;
}
@media (min-width: 1024px) {
  #trajectory .rows { gap: var(--s-7); }
  #trajectory .ic-list { gap: var(--s-4); }
  #trajectory .ic-row { padding-block: var(--s-3); }
}
@media (max-width: 639px) {
  #trajectory { --padt: 64px; --padb: 20px; height: auto; min-height: 100lvh; }
  #trajectory .grid--top { row-gap: 40px; }
  #trajectory .t-lead { font-size: var(--t-small); line-height: 1.38; margin-top: 6px !important; }
  #trajectory .rows { gap: 8px; margin-top: 8px; }
  #trajectory .rows__meta { font-size: 12px; }
  #trajectory .rows__body h3 { font-size: var(--t-body); margin-bottom: 2px; }
  #trajectory .rows__body p { font-size: var(--t-small); line-height: 1.35; }
  #trajectory .stack-frame { padding: 12px 14px; }
  #trajectory .ic-list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
  #trajectory .ic-row { border-top: 0; padding: 2px 0; gap: 10px; }
  #trajectory .ic-tile { --tile: 26px; }
  #trajectory .ic-row__title { font-size: var(--t-small); }
  #trajectory .ic-row__meta { display: none; }
}

/* Closing wordmark scaling (no top clipping) */
.footer--dark {
  padding-top: var(--s-5);
}
@media (max-width: 639px) {
  footer.closing.footer--dark {
    --padt: 64px;
    --padb: 48px;
    padding-top: var(--padt);
    padding-bottom: var(--padb);
    height: auto;
    min-height: 100lvh;
  }
  footer.closing > .wrap { row-gap: 10px; }
  footer.closing .footer__mark { display: none; }
  footer.closing .closing__cta { gap: 2px; }
  footer.closing .section-head--split { gap: var(--s-2); }
  footer.closing .closing__cta h2 { font-size: clamp(22px, 6.2vw, 26px); }
  footer.closing .closing__cta .t-lead { margin-top: 2px; font-size: var(--t-small); line-height: 1.35; }
  footer.closing .closing__cta .btn { height: 44px; }
  footer.closing .footer__lede { display: none; }
  footer.closing .closing__links { gap: 8px; margin-top: 0; }
  footer.closing .closing__links .grid { row-gap: var(--s-2); }
  footer.closing .footer__col { grid-column: auto / span 6; min-width: 0; overflow-wrap: anywhere; }
  footer.closing .footer__col h3 { margin-bottom: 2px; font-size: 13px; }
  footer.closing .footer__col ul { gap: 0; font-size: 13px; }
  footer.closing .footer__legal { margin-top: 0; padding-top: var(--s-2); gap: var(--s-2); }
  footer.closing .credits { display: none; }
}
.close__word {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: clamp(44px, 8.2vw, 126px);
  line-height: 1.08;
  letter-spacing: var(--display-tracking-xl);
  color: var(--ink);
  margin-top: auto;
  overflow: visible;
  white-space: nowrap;
}
@media (max-width: 639px) {
  .close__word { font-size: clamp(24px, 7.6vw, 32px); margin-top: 4px; }
}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="sharp"
      data-ground="sand"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <meta name="theme-color" content="#0e0f11" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Nayan Moni Hazarika — IoT & Connected Vehicle Backend Engineer"
        />
        <meta
          property="og:description"
          content="IoT and connected vehicle backend engineer (5–6 years onsite) scaling AWS telematics for 100K+ vehicles at 99.9% SLA, Sparkplug B mTLS/X.509 PKI, and 5,000+ msg/s MQTT/Kafka pipelines."
        />
        <meta property="og:image" content="share.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wdth,wght@85..100,400..700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="assets/system.css" />
        <link rel="stylesheet" href="assets/ui/cards.css" />
        <link rel="stylesheet" href="assets/motion/motion.css" />
        <link rel="stylesheet" href="assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="assets/layout/layout.css" />
        <link rel="stylesheet" href="assets/icons/icon.css" />
        <link rel="stylesheet" href="assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="assets/ui/base.css" />
        <link rel="stylesheet" href="assets/ui/window/fragment.css" />
        <link rel="stylesheet" href="assets/ui/diff-review/fragment.css" />
        <link rel="stylesheet" href="assets/ui/terminal-run/fragment.css" />
        <link rel="stylesheet" href="assets/ui/pipeline-board/fragment.css" />
        <link rel="stylesheet" href="assets/moments/liquid-type/moment.css" />
        <style dangerouslySetInnerHTML={{ __html: BRAND_AND_PAGE_CSS }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);",
          }}
        />
        <script src="assets/backgrounds/backgrounds.js" defer />
      </head>
      <body>
        {children}
        <Script src="assets/system.js" strategy="afterInteractive" type="module" />
        <Script
          src="assets/motion/motion.js"
          strategy="afterInteractive"
          type="module"
        />
        <Script
          src="assets/layout/layout.js"
          strategy="afterInteractive"
          type="module"
        />
        <Script
          src="assets/diagrams/mount.js"
          strategy="afterInteractive"
          type="module"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var links=[].slice.call(document.querySelectorAll('.nav__links > .nav__item > a.nav__link[href^="#"]'));if(!links.length)return;var map={};links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)map[s.id]=a;});var secs=Object.keys(map).map(function(k){return document.getElementById(k);});function upd(){var y=window.scrollY+window.innerHeight*0.35,cur=null;secs.forEach(function(s){if(s&&s.offsetTop<=y)cur=s.id;});links.forEach(function(a){var h=a.getAttribute('href').slice(1);if(h===cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}window.addEventListener('scroll',upd,{passive:true});upd();})();`,
          }}
        />
      </body>
    </html>
  );
}
