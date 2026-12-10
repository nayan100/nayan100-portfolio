import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ShelfShowcaseSection } from "@/components/ShelfShowcaseSection";

const GITHUB_URL = "https://github.com/nayan100";
const LINKEDIN_URL = "https://www.linkedin.com/in/nayan-iot-devloper";
const EMAIL_URL = "mailto:nayanmoni318@gmail.com";

const HERO_PALETTE =
  '{"bg":"#181a1e","surface":"#24272e","ink":"#edeef0","accent":"#8a8f98"}';

const CARD_LIT_PALETTE =
  '{"bg":"#cfd4dc","surface":"#eff1f5","ink":"#111317","accent":"#4b5563"}';

const STACK_HUB_DIAGRAM_JSON = JSON.stringify({
  layout: "hub",
  ground: "rings",
  alt: "Edge MQTT and raw socket pipelines connect Go, Kubernetes, Kafka, TimescaleDB, PostgreSQL/PostGIS, and AWS.",
  center: { label: "Ingestion Core", icon: "ui:activity" },
  spokes: [
    { label: "MQTT / spBv1.0", icon: "mqtt" },
    { label: "Go gRPC", icon: "go" },
    { label: "AWS MSK", icon: "kafka" },
    { label: "TimescaleDB", icon: "timescale" },
    { label: "PostGIS -50%", icon: "postgres" },
    { label: "ECS / EKS / K3s", icon: "kubernetes" },
  ],
});

/** Shared drawn arrow used inside the Marcus-styled primary button. */
function MarcusArrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nayan Moni Hazarika",
  jobTitle: "IoT & Connected Vehicle Backend Engineer",
  email: "mailto:nayanmoni318@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Jain University",
  },
  sameAs: [GITHUB_URL, LINKEDIN_URL],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }}
      />

      {/*
        type: software
        deal: hero collage (fluted-glass), nav nav-mega, close close-word, footer footer-dark, rhythm surface-pairs, buttons arrow, mark initial, grounds bg-band / bg-mist
        moments: liquid-type (#impact)
      */}
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
            <span className="mark" data-mark="stack" aria-hidden="true" />
            Nayan Hazarika
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#architecture">
                Systems{" "}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M3 4.5l3 3 3-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Cloud Telematics</p>
                    <a href="#projects">
                      TrackX 100K+ Core
                      <span>99.9% SLA · AIS-140 on AWS</span>
                    </a>
                    <a href="#impact">
                      CQRS &amp; AWS MSK
                      <span>5,000+ msg/s · 1M+ blueprint</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Edge &amp; Security</p>
                    <a href="#shelf">
                      Sparkplug B Twins
                      <span>CA X.509 mTLS + HSM + K3s</span>
                    </a>
                    <a href="#arch-diff">
                      IEC 62443 Zero-Trust
                      <span>QoS 1/0 isolation &amp; A/B OTA</span>
                    </a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#arch-diff">
                    <div className="panel">
                      <div className="stage stage--fade-br">
                        <div
                          className="at-corner fit"
                          style={{ ["--fit-max" as string]: "280px" }}
                        >
                          <div
                            className="ui ui-panel ui-term"
                            data-ui="terminal-run"
                          >
                            <div className="ui-term__head">
                              <span className="ui-dots" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                              </span>
                              <span className="ui-term__title">edge-pki</span>
                              <span className="ui-meta">k3s</span>
                            </div>
                            <div className="ui-term__screen" data-term-screen>
                              <div className="ui-term__track" data-term-track>
                                <div className="ui-term__ln ui-term__cmd">
                                  <span className="ui-term__cwd">~/edge</span>
                                  <span className="ui-term__sig">$</span>
                                  <span className="ui-term__typed">
                                    spbv1 --mtls-verify
                                  </span>
                                </div>
                                <div className="ui-term__ln ui-term__done">
                                  <b>X.509 HSM handshake ok</b>
                                  <span className="ui-term__dim">2.8 ms</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h4 className="t-card">Ingest &amp; mTLS Console</h4>
                    <p className="t-small muted">
                      Raw sockets beside Sparkplug B security enforcement
                    </p>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#shelf">
                Shelf
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#showcase">
                Showcase
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#projects">
                Projects
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#trajectory">
                Trajectory
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a
              className="nav__link"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a className="btn btn--primary" href={EMAIL_URL}>
              Email Nayan
              <MarcusArrow />
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Screen 1: Tracewood dark hero collage */}
        <section
          className="hero hero--collage"
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">
                  IoT &amp; telematics built for 100K+ vehicles
                </h1>
                <p className="hero__lead">
                  Backend engineer scaling AWS ingestion clusters at 99.9% SLA,
                  Sparkplug B mTLS/PKI gateways, and 5,000+ msg/s MQTT streams.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#shelf">
                    Explore Systems
                    <MarcusArrow />
                  </a>
                  <a className="btn btn--secondary" href={EMAIL_URL}>
                    Contact Nayan
                  </a>
                </div>
                <p className="hero__proof">
                  Bangalore, India · TrackX (2020–2025) &amp; Vyomchara (Mar
                  2025–May 2026) · -50% PostGIS latency
                </p>
              </div>

              <div
                className="hero__art span-6 start-7"
                data-fx="fluted-glass"
                data-fx-palette={HERO_PALETTE}
                role="img"
                aria-label="Production IoT telemetry cluster view showing 100K+ connected vehicles, 5,000+ msg/s EMQX and AWS MSK ingestion, and mTLS X.509 PKI gateways"
              >
                <div className="ly-piece ly-piece--main d-win" aria-hidden="true">
                  <div className="d-win__bar">
                    <span className="d-win__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>ap-south-1 · aws-ecs-eks · k3s-edge</span>
                  </div>
                  <div className="d-win__body">
                    <div className="d-side">
                      <span>
                        <i />
                        Overview
                      </span>
                      <span className="is-on">
                        <i />
                        Streams
                      </span>
                      <span>
                        <i />
                        mTLS PKI
                      </span>
                      <span>
                        <i />
                        PostGIS
                      </span>
                      <span>
                        <i />
                        A/B OTA
                      </span>
                      <span className="d-side__label">Protocols</span>
                      <span>
                        <i />
                        AIS-140
                      </span>
                      <span>
                        <i />
                        spBv1.0
                      </span>
                    </div>
                    <div className="d-main">
                      <div className="d-main__head">
                        <h4>Production Pipelines</h4>
                        <span className="d-btn">Inspect</span>
                      </div>
                      <div className="d-tabs">
                        <span className="is-on">100K+ Active</span>
                        <span>5K+ msg/s</span>
                        <span>X.509 HSM</span>
                      </div>
                      <div className="d-rows">
                        <div className="d-row">
                          <span className="d-thumb">TX</span>
                          <div>
                            <b>TrackX TCP Core</b>
                            <small>Node · Go · AIS-140</small>
                          </div>
                          <span className="num">104,820</span>
                          <span className="d-chip">99.9% SLA</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">FP</span>
                          <div>
                            <b>FleetPulse MSK</b>
                            <small>Go gRPC · TimescaleDB</small>
                          </div>
                          <span className="num">5,420/s</span>
                          <span className="d-chip">1M+ cap</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">SP</span>
                          <div>
                            <b>Vyomchara Edge</b>
                            <small>X.509 mTLS · HSM · K3s</small>
                          </div>
                          <span className="num">QoS 1/0</span>
                          <span className="d-chip">IEC 62443</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">PG</span>
                          <div>
                            <b>PostGIS Partitions</b>
                            <small>Composite GIN indexes</small>
                          </div>
                          <span className="num">-50.4%</span>
                          <span className="d-chip">11.4 ms</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">NV</span>
                          <div>
                            <b>360° DVR + NavIC</b>
                            <small>9-DOF IMU · WebRTC 5G</small>
                          </div>
                          <span className="num">spBv1.0</span>
                          <span className="d-chip d-chip--warn">mTLS Auth</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="ly-piece ly-piece--note d-card"
                  aria-hidden="true"
                >
                  <div className="d-card__row">
                    <h5>Verified Throughput</h5>
                    <span className="d-chip">AWS + Edge</span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>100K+ vehicles</b> live on AWS at 99.9% SLA
                    </span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>5,000+ msg/s</b> EMQX + MSK CQRS core
                    </span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>-50% latency</b> via partitioned PostGIS GIN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 2: Interactive ThreeUI Working Volumes 3D Bookshelf */}
        <ShelfShowcaseSection />

        {/* Screen 3: Live App Frame (Telemetry Stream + Sparkplug B Zero-Trust Diff) */}
        <section
          className="section bg-dots"
          id="architecture"
          aria-labelledby="arch-h"
        >
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="arch-h" className="span-5">
                Sparkplug B and TrackX packet console
              </h2>
              <div className="span-6 start-7">
                <p className="t-lead">
                  Every vehicle and sensor packet passes CA-signed X.509 mTLS,
                  QoS 1/0 priority routing, and partitioned PostGIS indexes.
                </p>
                <p style={{ marginTop: "var(--s-3)" }}>
                  <a className="link" href="#projects">
                    Inspect system proof captures
                  </a>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label="Production edge and AWS ingestion cluster alongside Sparkplug B X.509 mTLS policy diff"
              data-ui-pause-host
            >
              <div className="app__pane app__pane--list">
                <div
                  className="ui ui-panel ui-win"
                  data-ui="window"
                  data-open="Live"
                  data-work="Verifying"
                  data-done="Enforced"
                >
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      Ingestion <i>/</i> <b>Production</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <circle cx="7" cy="7" r="4.5" />
                        <path d="m10.5 10.5 3 3" />
                      </svg>
                      <span className="ui-win__ph">Filter</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        Trackers<em>104k</em>
                      </span>
                      <span className="ui-win__nav">
                        MSK/s<em>5.4k</em>
                      </span>
                      <span className="ui-win__nav">
                        Certs<em>HSM</em>
                      </span>
                      <span className="ui-win__nav">Enforced</span>
                      <span className="ui-win__label">Protocols</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>AIS-140
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>spBv1.0
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>Node</span>
                        <span>Workload</span>
                        <span>State</span>
                        <span>Latency</span>
                      </div>
                      <ul className="ui-win__rows">
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="1">
                            TX
                          </span>
                          <span className="ui-win__who">TrackX-TCP-01</span>
                          <span className="ui-win__sub">
                            AIS-140 hex, Fuel &amp; TPMS frame
                          </span>
                          <span className="ui-win__st" data-st>
                            Live
                          </span>
                          <span className="ui-win__age">11 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="3">
                            SP
                          </span>
                          <span className="ui-win__who">K3s-Twin-Alpha</span>
                          <span className="ui-win__sub">
                            spBv1.0 QoS 1 alert -&gt; Kafka
                          </span>
                          <span className="ui-win__st" data-st>
                            Live
                          </span>
                          <span className="ui-win__age">18 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="4">
                            CA
                          </span>
                          <span className="ui-win__who">IEC62443-Proxy</span>
                          <span className="ui-win__sub">
                            X.509 mTLS + HSM CRL validation
                          </span>
                          <span className="ui-win__st is-you" data-st>
                            Verifying
                          </span>
                          <span className="ui-win__age">2.8 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="2">
                            GO
                          </span>
                          <span className="ui-win__who">Go-Core-gRPC</span>
                          <span className="ui-win__sub">
                            5,000+ msg/s Timescale write
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Enforced
                          </span>
                          <span className="ui-win__age">1.4 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="5">
                            OT
                          </span>
                          <span className="ui-win__who">A/B-OTA-Agent</span>
                          <span className="ui-win__sub">
                            Signed /dev/ttyUSB0 edge bundle
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Enforced
                          </span>
                          <span className="ui-win__age">Slot A</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="1">
                            PG
                          </span>
                          <span className="ui-win__who">PostGIS-Shard</span>
                          <span className="ui-win__sub">
                            GIN + composite partition query
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Enforced
                          </span>
                          <span className="ui-win__age">-50%</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="3">
                            NV
                          </span>
                          <span className="ui-win__who">DVR-WebRTC-5G</span>
                          <span className="ui-win__sub">
                            9-DOF IMU + NavIC GNSS Protobuf
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Enforced
                          </span>
                          <span className="ui-win__age">9 ms</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="app__pane app__pane--open" id="arch-diff" data-ui-loop>
                <div className="ui ui-panel ui-diff" data-ui="diff-review">
                  <div className="ui-diff__head">
                    <svg
                      className="ui-icon ui-diff__fold"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />
                    </svg>
                    <span className="ui-diff__tool" aria-hidden="true">
                      <img
                        src="assets/icons/go.svg"
                        alt=""
                        width="14"
                        height="14"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="ui-diff__repo">
                      nayan100/vyomchara-edge
                    </span>
                    <i className="ui-diff__slash" aria-hidden="true">
                      /
                    </i>
                    <span className="ui-diff__path">
                      <span className="ui-diff__dir">proxy/</span>
                      <b>spbv1_mtls.go</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-diff__stat">
                      <b className="is-add">
                        <span className="ui-diff__was">+3</span>
                        <span className="ui-diff__now">+4</span>
                      </b>
                      <b className="is-del">
                        <span className="ui-diff__was">&minus;2</span>
                        <span className="ui-diff__now">&minus;3</span>
                      </b>
                      <span className="ui-diff__bar" aria-hidden="true">
                        <i className="is-add" />
                        <i className="is-add" />
                        <i className="is-add" />
                        <i className="is-del" />
                        <i className="is-del" />
                      </span>
                    </span>
                  </div>
                  <div className="ui-diff__hunk">
                    <span>@@ -41,14 +41,16 @@</span>{" "}
                    <em className="ui-diff__sig">
                      func routeSparkplugFrame(pkt *spBv1.Frame) error
                    </em>
                  </div>
                  <div className="ui-diff__lines">
                    <div className="ui-diff__ln">
                      <i>41</i>
                      <i>41</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">if</span> err :=
                        hsm.VerifyX509Chain(pkt.Cert); err != nil &#123;{" "}
                        <span className="k">return</span> err &#125;
                      </span>
                    </div>
                    <div className="ui-diff__ln is-del">
                      <i>42</i>
                      <i />
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="f">publishKafka</span>(pkt,{" "}
                        <mark className="ui-diff__w">
                          <span className="n">QoS0</span>
                        </mark>
                        )
                      </span>
                    </div>
                    <div className="ui-diff__ln is-add">
                      <i />
                      <i>42</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        qos := <span className="f">selectQoS</span>(pkt.Type,{" "}
                        <mark className="ui-diff__w">QoS1Critical</mark>)
                      </span>
                    </div>
                    <div className="ui-diff__ln is-target" data-diff-target>
                      <i>43</i>
                      <i>43</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="f">iecProxy.Forward</span>(pkt,{" "}
                        <mark className="ui-diff__w">
                          <span className="n">8000</span>
                        </mark>
                        )
                      </span>
                    </div>
                    <div className="ui-diff__sug" data-diff-sug>
                      <div className="ui-diff__ln is-add">
                        <i />
                        <i>43</i>
                        <span className="ui-diff__code" data-i="1">
                          <span className="ui-diff__ind"> </span>
                          <span className="k">return</span> iecProxy.
                          <span className="f">ForwardWithHSM</span>(pkt, qos,{" "}
                          <mark className="ui-diff__w">K3sFailover</mark>)
                        </span>
                      </div>
                    </div>
                    <div className="ui-diff__thread">
                      <div className="ui-diff__by">
                        <span className="ui-avatar" data-tone="4">
                          NH
                        </span>
                        <span className="ui-diff__name">Nayan Hazarika</span>
                        <span className="ui-diff__time">IEC 62443</span>
                        <span className="ui-spacer" />
                        <span className="ui-diff__act" data-diff-act>
                          <button
                            className="ui-btn ui-btn--sm ui-diff__apply"
                            type="button"
                            tabIndex={-1}
                            data-diff-apply
                          >
                            <span className="ui-diff__lbl">Enforce policy</span>
                            <i className="ui-diff__spin" aria-hidden="true" />
                          </button>
                          <span className="ui-chip ui-diff__done">
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                              <path
                                d="m4 8.4 2.6 2.6L12 5.4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            Active
                          </span>
                        </span>
                      </div>
                      <div className="ui-diff__msg">
                        Isolate QoS 1 critical alerts from QoS 0 heartbeats
                        over CA-signed X.509 mTLS + HSM.
                      </div>
                    </div>
                    <div className="ui-diff__ln">
                      <i>44</i>
                      <i>44</i>
                      <span className="ui-diff__code" data-i="0">
                        &#125;
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 4: Interactive 5-Project Video + System UI Showcase */}
        <ProjectShowcase />

        {/* Screen 5: Production Architecture Proof Cards (Uniform UI Stills) */}
        <section
          className="section bg-mist"
          id="projects"
          aria-labelledby="proj-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="proj-h">TrackX, Sparkplug B, and FleetPulse proofs</h2>
              <p>
                Verified UI captures across 100K+ AWS telematics, X.509 mTLS
                edge clusters, and 5,000+ msg/s CQRS pipelines.
              </p>
            </div>

            <div className="grid open-cards">
              <article className="card card--row">
                <h3>TrackX 100K+ AIS-140 Core</h3>
                <p>
                  Raw binary TCP/UDP decoders on AWS ECS/EKS at 99.9% SLA and
                  -50% PostGIS latency.
                </p>
                <a
                  className="card__link link"
                  href="https://trackxgps.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit TrackX GPS
                </a>
                <div className="panel panel--flush">
                  <img
                    className="proj-proof__img"
                    src="/projects/proof-trackx-ais140.webp"
                    alt="TrackX production ingestion dashboard showing 104,820 active trackers, 99.94% SLA, and PostGIS -50.4% partitioned index latency"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              <article className="card card--row">
                <h3>Zero-Trust Sparkplug B Edge</h3>
                <p>
                  QoS 1/0 isolation with CA X.509 mTLS, HSM keys, K3s, and
                  signed A/B OTA.
                </p>
                <a
                  className="card__link link"
                  href="https://github.com/VYOM-IoT/digitaltwin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Inspect SmartRoom repo
                </a>
                <div className="panel panel--flush">
                  <img
                    className="proj-proof__img"
                    src="/projects/proof-mtls-pki-mesh.webp"
                    alt="Vyomchara Sparkplug B spBv1.0 zero-trust console displaying mTLS X.509 HSM handshake and K3s serial passthrough pods"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              <article className="card card--row" id="proj-fms">
                <h3>CQRS 5,000+ msg/s &amp; Indoor IPS</h3>
                <p>
                  EMQX + AWS MSK blueprint for 1M+ units with Go gRPC, PyFlink,
                  and BLE/Wi-Fi IPS.
                </p>
                <a
                  className="card__link link"
                  href="https://github.com/nayan100/fleet-management-system"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Inspect FleetPulse repo
                </a>
                <div className="panel panel--flush">
                  <img
                    className="proj-proof__img"
                    src="/projects/proof-fms-cqrs-ips.webp"
                    alt="FleetPulse CQRS Go Core gRPC latency metrics, PyFlink anomaly status, and TTDF BLE/Wi-Fi RSSI triangulation payload"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Screen 6: Dealt Moment (liquid-type) + Core Ingestion Hub Diagram */}
        <section className="section" id="impact" aria-labelledby="impact-h">
          <div className="wrap">
            <div
              data-moment="liquid-type"
              className="section-head"
              style={{ maxWidth: "none" }}
            >
              <h2 id="impact-h" className="mo-lt__type">
                Telemetry architecture across MQTT, Kafka, and AWS
              </h2>
              <p>
                Scaled production ingestion to 100K+ connected vehicles at 99.9%
                SLA, 5,000+ msg/s for 1M+ devices, and -50% PostGIS latency.
              </p>
            </div>

            <div className="frame fill frame--diagram">
              <div className="dg" data-diagram={STACK_HUB_DIAGRAM_JSON} />
            </div>
          </div>
        </section>

        {/* Screen 7: Engineering Career Trajectory & Verified Tooling */}
        <section
          className="section ground-surface"
          id="trajectory"
          aria-labelledby="traj-h"
        >
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5">
                <h2 id="traj-h">Engineering trajectory</h2>
                <p
                  className="t-lead"
                  style={{ marginTop: "var(--s-4)", color: "var(--ink)" }}
                >
                  Five to six years onsite from TrackX Intern to VP of Tech and
                  Senior Backend Systems Engineer at Vyomchara.
                </p>
                <p style={{ marginTop: "var(--s-3)" }}>
                  <a
                    className="link"
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View LinkedIn profile
                  </a>
                </p>
                <div className="rows">
                  <div className="rows__item">
                    <div className="rows__meta">MAR 2025 – MAY 2026</div>
                    <div className="rows__body">
                      <h3>Vyomchara (IIT ISM Dhanbad)</h3>
                      <p>
                        Senior Backend &amp; Systems Engineer: Sparkplug B
                        twins, X.509 mTLS + HSM, IEC 62443 proxy, K3s OTA, and
                        360° DVR 9-DOF IMU/NavIC WebRTC.
                      </p>
                    </div>
                  </div>
                  <div className="rows__item">
                    <div className="rows__meta">2020 – 2025</div>
                    <div className="rows__body">
                      <h3>TrackX (formerly CarX.io)</h3>
                      <p>
                        Intern to VP of Tech: scaled to 100K+ active vehicles at
                        99.9% SLA on AWS with AIS-140 binary decoders and -50%
                        PostGIS latency.
                      </p>
                    </div>
                  </div>
                  <div className="rows__item">
                    <div className="rows__meta">TEXMIN · B.TECH</div>
                    <div className="rows__body">
                      <h3>IIT ISM Dhanbad (Texmin) Sensor Mesh</h3>
                      <p>
                        Ecross Tech Full-Stack Lead on JTD Sensor Dashboard &amp;
                        TTDF BLE/Wi-Fi RSSI IPS. B.Tech Information Science, Jain
                        University (2014–2020).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="span-6 start-7 stack-frame ic-dark frame"
                data-visual=""
                role="img"
                aria-label="Verified production engineering stack: Go, MQTT Sparkplug B, PostgreSQL PostGIS, Apache Kafka AWS MSK, Kubernetes EKS and K3s, TypeScript Node.js"
              >
                <p
                  className="t-label muted"
                  style={{ marginBottom: "var(--s-3)" }}
                >
                  Production infrastructure stack
                </p>
                <div className="ic-list">
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic ic-wide"
                        src="assets/icons/go.svg"
                        alt="Go"
                        width="40"
                        height="15"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">Go &amp; gRPC Core</div>
                      <div className="ic-row__meta">
                        CQRS workers &amp; raw TCP/UDP decoders
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      5K+ msg/s
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/mqtt.svg"
                        alt="MQTT Sparkplug B"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">MQTT / Sparkplug B</div>
                      <div className="ic-row__meta">
                        EMQX, Mosquitto &amp; X.509 mTLS + HSM
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      spBv1.0
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/postgres.svg"
                        alt="PostgreSQL PostGIS"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">PostgreSQL / PostGIS</div>
                      <div className="ic-row__meta">
                        Composite GIN indexes &amp; table partitions
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      -50% p99
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic ic-tall ic-ink"
                        src="assets/icons/kafka.svg"
                        alt="Apache Kafka"
                        width="25"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">Kafka &amp; AWS MSK</div>
                      <div className="ic-row__meta">
                        TimescaleDB &amp; PyFlink stream alerts
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      1M+ cap
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/kubernetes.svg"
                        alt="Kubernetes EKS and K3s"
                        width="40"
                        height="39"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">AWS EKS &amp; K3s Edge</div>
                      <div className="ic-row__meta">
                        ECS/RDS clusters &amp; signed A/B OTA
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      99.9% SLA
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/typescript.svg"
                        alt="TypeScript and Node.js"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">Node.js / TypeScript</div>
                      <div className="ic-row__meta">
                        GraphQL, WebSockets, WebRTC &amp; Redis
                      </div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      AIS-140
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Screen 8: Close + Dark Footer */}
      <footer
        className="footer closing footer--dark"
        id="contact"
        aria-labelledby="close-h"
      >
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Architect your next IoT system</h2>
                <p className="t-lead">
                  Bangalore onsite engineering across 100K+ connected vehicles,
                  Sparkplug B mTLS gateways, and 99.9% AWS uptime.
                </p>
              </div>
              <a className="btn btn--primary" href="#shelf">
                Explore Systems
                <MarcusArrow />
              </a>
            </div>
            <p className="close__word" aria-hidden="true">
              Nayan Hazarika
            </p>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="footer__mark" href="#top">
                  Nayan Moni Hazarika
                </a>
                <p className="footer__lede">
                  IoT &amp; Connected Vehicle Backend Engineer · Bangalore, India
                  (Open to On-Site).
                </p>
              </div>
              <div className="span-2 footer__col">
                <h3>Systems</h3>
                <ul>
                  <li>
                    <a href="#shelf">Working Volumes 3D</a>
                  </li>
                  <li>
                    <a href="#architecture">mTLS &amp; Ingest console</a>
                  </li>
                  <li>
                    <a href="#showcase">Video &amp; UI reels</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Proofs</h3>
                <ul>
                  <li>
                    <a
                      href="https://trackxgps.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      TrackX Platform
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/VYOM-IoT/digitaltwin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SmartRoom Twin
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/nayan100/fleet-management-system"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FleetPulse FMS
                    </a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Trajectory</h3>
                <ul>
                  <li>
                    <a href="#trajectory">Vyomchara (2025–2026)</a>
                  </li>
                  <li>
                    <a href="#trajectory">TrackX (2020–2025)</a>
                  </li>
                  <li>
                    <a href="#trajectory">Ecross &amp; Jain Univ</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Connect</h3>
                <ul>
                  <li>
                    <a href={EMAIL_URL}>Email Nayan</a>
                  </li>
                  <li>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Nayan Moni Hazarika · Bangalore, India</span>
              <div className="socials">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
              <span className="credits">
                Product names and logos are trademarks of their owners.
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
