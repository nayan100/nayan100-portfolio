"use client";

import { useEffect, useRef, useState } from "react";
import { CompleteShelfLandingPage } from "@/shaders/landing-pages/LandingPages";
import "@/shaders/threeui.css";

export function ShelfShowcaseSection() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shelfUrl, setShelfUrl] = useState("/landing-pages/projects-shelf.html");

  useEffect(() => {
    let active = true;
    // Resolve cleanly on hosts with cleanUrls (e.g., Vercel stripping .html from static exports)
    fetch("/landing-pages/projects-shelf.html", { method: "HEAD" })
      .then((res) => {
        if (!active || res.ok) return;
        return fetch("/landing-pages/projects-shelf", { method: "HEAD" }).then(
          (cleanRes) => {
            if (active && cleanRes.ok) {
              setShelfUrl("/landing-pages/projects-shelf");
            }
          },
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === "undefined") return;

    const notify = (visible: boolean) => {
      const iframe = host.querySelector("iframe");
      if (iframe) {
        iframe.dataset.inView = String(visible);
        iframe.contentWindow?.postMessage(
          { type: "threeui:visibility", visible },
          "*",
        );
      }
    };

    const rect = host.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      notify(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          notify(entry.isIntersecting);
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [shelfUrl]);

  return (
    <section
      className="section section--shelf"
      id="shelf"
      aria-labelledby="shelf-h"
    >
      <div className="wrap">
        <div className="section-head--split shelf-head">
          <div>
            <h2 id="shelf-h">Seven systems on the shelf</h2>
            <p className="t-lead">
              Wheel or select any monograph (Volumes I–VII) to inspect each
              production system across TrackX, Vyomchara, FleetPulse, and
              Texmin.
            </p>
          </div>
          <a
            className="link"
            href={shelfUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open full-screen shelf
          </a>
        </div>

        <div
          ref={hostRef}
          className="frame fill shader-frame shader-frame--shelf"
          data-product="threeui-shelf"
        >
          <CompleteShelfLandingPage
            sourceUrl={shelfUrl}
            headingFont="iowan-old-style"
            bodyFont="inter"
            headingWeight="400"
            bodyWeight="400"
            primaryColor="#c87046"
            headingSize={60}
            bodySize={12}
            headingLetterSpacing={-0.055}
          />
        </div>
      </div>
    </section>
  );
}
