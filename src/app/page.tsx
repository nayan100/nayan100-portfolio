const GITHUB_URL = "https://github.com/nayan100";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/nayan-moni-hazarika-981022186/";
const EMAIL_URL = "mailto:nayanmoni318@gmail.com";

const HERO_PALETTE =
  '{"bg":"#181a1e","surface":"#24272e","ink":"#edeef0","accent":"#8a8f98"}';

const CARD_LIT_PALETTE =
  '{"bg":"#cfd4dc","surface":"#eff1f5","ink":"#111317","accent":"#4b5563"}';

const MINING_DIAGRAM_JSON = JSON.stringify({
  layout: "fanin",
  ground: "none",
  alt: "ESP32 Mesh, MQTT, Linux, and C telemetry nodes flow into the ISA-95 Edge Gateway and Digital Twin.",
  sources: [
    { label: "ESP32 Mesh", icon: "espressif", sub: "Shaft sensors" },
    { label: "MQTT", icon: "mqtt", sub: "QoS 1 broker" },
    { label: "Yocto Linux", icon: "linux-tux", sub: "Secure Boot" },
    { label: "FreeRTOS", icon: "c", sub: "MISRA-C node" },
  ],
  target: { label: "Edge Gateway", icon: "ui:cpu" },
  then: { label: "Digital Twin", icon: "ui:layers", meta: "ISA-95 sync" },
});

const STACK_HUB_DIAGRAM_JSON = JSON.stringify({
  layout: "hub",
  ground: "rings",
  alt: "Telemetry and firmware automation connect Go, Kubernetes, Kafka, TimescaleDB, AWS, and Docker.",
  center: { label: "Telemetry Core", icon: "ui:activity" },
  spokes: [
    { label: "Go", icon: "go" },
    { label: "Kubernetes", icon: "kubernetes" },
    { label: "Kafka", icon: "kafka" },
    { label: "TimescaleDB", icon: "timescale" },
    { label: "AWS", icon: "aws" },
    { label: "Docker", icon: "docker" },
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

export default function Home() {
  return (
    <>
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
                Architecture{" "}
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
                    <p className="t-label">Cloud Telemetry</p>
                    <a href="#architecture">
                      AIS-140 Streams
                      <span>100k+ concurrent vehicles</span>
                    </a>
                    <a href="#impact">
                      MQTT Ingestion
                      <span>70k+ streams at 99.9% uptime</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Edge &amp; Firmware</p>
                    <a href="#projects">
                      Mining 4.0 Mesh
                      <span>ISA-95 twins with Secure Boot</span>
                    </a>
                    <a href="#proj-misra">
                      MISRA-C Audits
                      <span>60-second deterministic checks</span>
                    </a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#arch-diff">
                    <div className="panel">
                      <div className="stage stage--fade-br">
                        <div className="at-corner fit" style={{ ["--fit-max" as string]: "280px" }}>
                          <div className="ui ui-panel ui-term" data-ui="terminal-run">
                            <div className="ui-term__head">
                              <span className="ui-dots" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                              </span>
                              <span className="ui-term__title">misra-audit</span>
                              <span className="ui-meta">cli</span>
                            </div>
                            <div className="ui-term__screen" data-term-screen>
                              <div className="ui-term__track" data-term-track>
                                <div className="ui-term__ln ui-term__cmd">
                                  <span className="ui-term__cwd">~/fw</span>
                                  <span className="ui-term__sig">$</span>
                                  <span className="ui-term__typed">audit --strict</span>
                                </div>
                                <div className="ui-term__ln ui-term__done">
                                  <b>128 rules verified</b>
                                  <span className="ui-term__dim">in 60s</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h4 className="t-card">Telemetry &amp; Audit Console</h4>
                    <p className="t-small muted">Live vehicle streams beside firmware diffs</p>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#projects">
                Projects
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#impact">
                Automation
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#trajectory">
                Trajectory
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="nav__link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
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
                  IoT systems architecture for industrial scale
                </h1>
                <p className="hero__lead">
                  Nayan Moni Hazarika builds edge-to-cloud telemetry for 100,000+
                  concurrent vehicles, 70,000+ MQTT streams, and safety-critical
                  firmware audits at 99.9% uptime.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#projects">
                    Explore Projects
                    <MarcusArrow />
                  </a>
                  <a className="btn btn--secondary" href={EMAIL_URL}>
                    Contact Nayan
                  </a>
                </div>
                <p className="hero__proof">
                  AIS-140 telematics, ISA-95 mining twins, and MISRA-C:2012
                  verification.
                </p>
              </div>

              <div
                className="hero__art span-6 start-7"
                data-fx="fluted-glass"
                data-fx-palette={HERO_PALETTE}
                role="img"
                aria-label="Live telemetry fleet console showing 100,000+ AIS-140 vehicle streams and automated MISRA-C firmware audit results"
              >
                <div className="ly-piece ly-piece--main d-win" aria-hidden="true">
                  <div className="d-win__bar">
                    <span className="d-win__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>telemetry · ap-south-1</span>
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
                        Gateways
                      </span>
                      <span>
                        <i />
                        Audits
                      </span>
                      <span>
                        <i />
                        Alerts
                      </span>
                      <span className="d-side__label">Standards</span>
                      <span>
                        <i />
                        AIS-140
                      </span>
                      <span>
                        <i />
                        ISA-95
                      </span>
                    </div>
                    <div className="d-main">
                      <div className="d-main__head">
                        <h4>Telemetry Nodes</h4>
                        <span className="d-btn">Inspect</span>
                      </div>
                      <div className="d-tabs">
                        <span className="is-on">All 104k</span>
                        <span>MQTT 71k</span>
                        <span>Audited 100%</span>
                      </div>
                      <div className="d-rows">
                        <div className="d-row">
                          <span className="d-thumb">V1</span>
                          <div>
                            <b>AIS-140 Fleet Gateway</b>
                            <small>Kafka · Go ingest</small>
                          </div>
                          <span className="num">102,480</span>
                          <span className="d-chip">99.9% live</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">M4</span>
                          <div>
                            <b>Mining 4.0 Shaft Mesh</b>
                            <small>ESP32 · Yocto OTA</small>
                          </div>
                          <span className="num">70,412</span>
                          <span className="d-chip">ISA-95 sync</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">C1</span>
                          <div>
                            <b>BMS CAN-Bus Firmware</b>
                            <small>MISRA-C:2012 · IEC 62304</small>
                          </div>
                          <span className="num">60 s</span>
                          <span className="d-chip">Verified</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">TS</span>
                          <div>
                            <b>TimescaleDB Storage</b>
                            <small>Sub-second telemetry write</small>
                          </div>
                          <span className="num">14 ms</span>
                          <span className="d-chip">Healthy</span>
                        </div>
                        <div className="d-row">
                          <span className="d-thumb">HS</span>
                          <div>
                            <b>HSM Key Storage</b>
                            <small>Secure Boot key ring</small>
                          </div>
                          <span className="num">256-bit</span>
                          <span className="d-chip d-chip--warn">OTA signed</span>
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
                    <h5>Production Telemetry</h5>
                    <span className="d-chip">Verified</span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>100k+ vehicles</b> streamed via Kafka
                    </span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>70k+ MQTT</b> nodes at 99.9% uptime
                    </span>
                  </div>
                  <div className="d-note__line">
                    <i>✓</i>
                    <span>
                      <b>60s audits</b> with 60% less latency
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 2: Live App Frame (Telemetry Stream + MISRA-C Diff Review) */}
        <section
          className="section bg-dots"
          id="architecture"
          aria-labelledby="arch-h"
        >
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="arch-h" className="span-5">
                Telemetry and audit console.{" "}
                <span className="muted">
                  Fleet streams beside firmware diffs.
                </span>
              </h2>
              <div className="span-6 start-7">
                <p className="t-lead">
                  Every vehicle packet and MISRA-C verification check runs inside
                  one deterministic pipeline from edge firmware to TimescaleDB.
                </p>
                <p style={{ marginTop: "var(--s-4)" }}>
                  <a className="link" href="#projects">
                    Inspect reference architectures
                  </a>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label="AIS-140 telemetry queue beside an automated MISRA-C:2012 firmware code review diff"
              data-ui-pause-host
            >
              <div className="app__pane app__pane--list">
                <div
                  className="ui ui-panel ui-win"
                  data-ui="window"
                  data-open="Live"
                  data-work="Auditing"
                  data-done="Verified"
                >
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      Telemetry <i>/</i> <b>Production</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <circle cx="7" cy="7" r="4.5" />
                        <path d="m10.5 10.5 3 3" />
                      </svg>
                      <span className="ui-win__ph">Search</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        Streams<em>104k</em>
                      </span>
                      <span className="ui-win__nav">
                        MQTT<em>71k</em>
                      </span>
                      <span className="ui-win__nav">
                        Audits<em>12</em>
                      </span>
                      <span className="ui-win__nav">Verified</span>
                      <span className="ui-win__label">Protocols</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>AIS-140
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>ISA-95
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
                            EC
                          </span>
                          <span className="ui-win__who">ECU-CAN0</span>
                          <span className="ui-win__sub">
                            AIS-140 GPS packet burst
                          </span>
                          <span className="ui-win__st" data-st>
                            Live
                          </span>
                          <span className="ui-win__age">12 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="3">
                            MN
                          </span>
                          <span className="ui-win__who">ESP32-Mesh-04</span>
                          <span className="ui-win__sub">
                            Shaft 4 methane telemetry
                          </span>
                          <span className="ui-win__st" data-st>
                            Live
                          </span>
                          <span className="ui-win__age">18 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="4">
                            BM
                          </span>
                          <span className="ui-win__who">BMS-UART-12</span>
                          <span className="ui-win__sub">
                            MISRA-C Rule 17.7 check
                          </span>
                          <span className="ui-win__st is-you" data-st>
                            Auditing
                          </span>
                          <span className="ui-win__age">60 s</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="2">
                            KF
                          </span>
                          <span className="ui-win__who">Kafka-Ingest-08</span>
                          <span className="ui-win__sub">
                            Partition rebalance pass
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Verified
                          </span>
                          <span className="ui-win__age">4 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="5">
                            OT
                          </span>
                          <span className="ui-win__who">Yocto-OTA-02</span>
                          <span className="ui-win__sub">
                            Signed delta bundle v4.2
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Verified
                          </span>
                          <span className="ui-win__age">1.4 s</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="1">
                            TS
                          </span>
                          <span className="ui-win__who">Timescale-Shard</span>
                          <span className="ui-win__sub">
                            Hypertable compression job
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Verified
                          </span>
                          <span className="ui-win__age">14 ms</span>
                        </li>
                        <li className="ui-win__row" data-row>
                          <span className="ui-avatar" data-tone="3">
                            HS
                          </span>
                          <span className="ui-win__who">HSM-Enclave</span>
                          <span className="ui-win__sub">
                            ECDSA device attestation
                          </span>
                          <span className="ui-win__st is-done" data-st>
                            Verified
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
                        src="assets/icons/c.svg"
                        alt=""
                        width="14"
                        height="14"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="ui-diff__repo">
                      nayan100/safety-critical
                    </span>
                    <i className="ui-diff__slash" aria-hidden="true">
                      /
                    </i>
                    <span className="ui-diff__path">
                      <span className="ui-diff__dir">firmware/can/</span>
                      <b>rx_isr.c</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-diff__stat">
                      <b className="is-add">
                        <span className="ui-diff__was">+4</span>
                        <span className="ui-diff__now">+5</span>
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
                    <span>@@ -38,14 +38,16 @@</span>{" "}
                    <em className="ui-diff__sig">
                      int32_t can_rx_drain(can_ring_t *ring)
                    </em>
                  </div>
                  <div className="ui-diff__lines">
                    <div className="ui-diff__ln">
                      <i>38</i>
                      <i>38</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">const</span> uint32_t max_frames =
                        CAN_RING_CAP;
                      </span>
                    </div>
                    <div className="ui-diff__ln is-del">
                      <i>39</i>
                      <i />
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">while</span> (ring-&gt;count &gt;{" "}
                        <mark className="ui-diff__w">
                          <span className="n">0</span>
                        </mark>
                        ) &#123;
                      </span>
                    </div>
                    <div className="ui-diff__ln is-add">
                      <i />
                      <i>39</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">for</span> (uint32_t i = 0U; i &lt;{" "}
                        <mark className="ui-diff__w">max_frames</mark>; i++)
                        &#123;
                      </span>
                    </div>
                    <div className="ui-diff__ln is-target" data-diff-target>
                      <i>40</i>
                      <i>40</i>
                      <span className="ui-diff__code" data-i="2">
                        <span className="ui-diff__ind"> </span>
                        <span className="f">hsm_verify_crc</span>(ring-&gt;head,{" "}
                        <mark className="ui-diff__w">
                          <span className="n">8000</span>
                        </mark>
                        );
                      </span>
                    </div>
                    <div className="ui-diff__sug" data-diff-sug>
                      <div className="ui-diff__ln is-add">
                        <i />
                        <i>40</i>
                        <span className="ui-diff__code" data-i="2">
                          <span className="ui-diff__ind"> </span>
                          err = <span className="f">hsm_verify_crc</span>
                          (ring-&gt;head,{" "}
                          <mark className="ui-diff__w">CAN_TIMEOUT_US</mark>);
                        </span>
                      </div>
                    </div>
                    <div className="ui-diff__thread">
                      <div className="ui-diff__by">
                        <span className="ui-avatar" data-tone="4">
                          NH
                        </span>
                        <span className="ui-diff__name">Nayan Hazarika</span>
                        <span className="ui-diff__time">60s trace</span>
                        <span className="ui-spacer" />
                        <span className="ui-diff__act" data-diff-act>
                          <button
                            className="ui-btn ui-btn--sm ui-diff__apply"
                            type="button"
                            tabIndex={-1}
                            data-diff-apply
                          >
                            <span className="ui-diff__lbl">Apply rule</span>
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
                            Applied
                          </span>
                        </span>
                      </div>
                      <div className="ui-diff__msg">
                        MISRA-C:2012 Rule 17.7: bind return status and cap
                        loop depth.
                      </div>
                    </div>
                    <div className="ui-diff__ln">
                      <i>41</i>
                      <i>41</i>
                      <span className="ui-diff__code" data-i="2">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">if</span> (err != 0) &#123;{" "}
                        <span className="k">return</span>{" "}
                        err; &#125;
                      </span>
                    </div>
                    <div className="ui-diff__ln is-del">
                      <i>42</i>
                      <i />
                      <span className="ui-diff__code" data-i="2">
                        <span className="ui-diff__ind"> </span>
                        <span className="f">mqtt_enqueue</span>(ring-&gt;head);
                      </span>
                    </div>
                    <div className="ui-diff__ln is-add">
                      <i />
                      <i>42</i>
                      <span className="ui-diff__code" data-i="2">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">if</span> (
                        <span className="f">mqtt_enqueue</span>(ring-&gt;head)
                        != 0) &#123; <span className="k">break</span>; &#125;
                      </span>
                    </div>
                    <div className="ui-diff__ln">
                      <i>43</i>
                      <i>43</i>
                      <span className="ui-diff__code" data-i="2">
                        <span className="ui-diff__ind"> </span>
                        <span className="f">can_ring_pop</span>(ring);
                      </span>
                    </div>
                    <div className="ui-diff__ln">
                      <i>44</i>
                      <i>44</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>&#125;
                      </span>
                    </div>
                    <div className="ui-diff__ln">
                      <i>45</i>
                      <i>45</i>
                      <span className="ui-diff__code" data-i="1">
                        <span className="ui-diff__ind"> </span>
                        <span className="k">return</span> 0;
                      </span>
                    </div>
                    <div className="ui-diff__ln">
                      <i>46</i>
                      <i>46</i>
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

        {/* Screen 3: Reference Case Studies (3-up open cards with silk-folds + UI/diagram) */}
        <section
          className="section bg-mist"
          id="projects"
          aria-labelledby="proj-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="proj-h">Reference systems and specifications</h2>
              <p>
                Clean-room implementations covering high-concurrency telematics,
                mining digital twins, and safety-critical firmware audits.
              </p>
            </div>

            <div className="grid open-cards">
              <article className="card card--row">
                <h3>AIS-140 Telemetry Architecture</h3>
                <p>
                  100k+ concurrent vehicle streams with sub-second Kafka and
                  TimescaleDB ingestion.
                </p>
                <a
                  className="card__link link"
                  href="https://github.com/nayan100/reference-ais140-scale"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View AIS-140 spec
                </a>
                <div
                  className="panel panel--flush"
                  data-fx="silk-folds"
                  data-fx-seed="101"
                  data-fx-palette={CARD_LIT_PALETTE}
                  data-ui-pause-host=""
                  data-ui-loop=""
                  role="img"
                  aria-label="AIS-140 Kubernetes and Kafka ingest pipeline stages"
                >
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit">
                      <div
                        className="ui ui-panel ui-pipe"
                        data-ui="pipeline-board"
                      >
                        <div className="ui-pipe__head">
                          <span className="ui-pipe__repo">ais140-scale</span>
                          <i className="ui-pipe__slash">/</i>
                          <code className="ui-pipe__ref">main</code>
                          <span className="ui-spacer" />
                          <span
                            className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip"
                            data-pipe-chip
                            data-done="Healthy"
                          >
                            Streaming
                          </span>
                        </div>
                        <ol className="ui-pipe__steps">
                          <li className="ui-pipe__step is-done" data-step="go">
                            <span className="ui-pipe__ico">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-pipe__name">
                              <span
                                className="ui-pipe__tool"
                                aria-hidden="true"
                              >
                                <img
                                  src="assets/icons/go.svg"
                                  alt=""
                                  width="13"
                                  height="13"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </span>
                              <span className="ui-pipe__nm">Ingest</span>
                            </span>
                            <span className="ui-pipe__time" data-time="">
                              4 ms
                            </span>
                            <span className="ui-pipe__bar">
                              <i />
                            </span>
                          </li>
                          <li
                            className="ui-pipe__step is-done"
                            data-step="kafka"
                          >
                            <span className="ui-pipe__ico">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-pipe__name">
                              <span
                                className="ui-pipe__tool"
                                aria-hidden="true"
                              >
                                <img
                                  src="assets/icons/kafka.svg"
                                  alt=""
                                  width="13"
                                  height="13"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </span>
                              <span className="ui-pipe__nm">Broker</span>
                            </span>
                            <span className="ui-pipe__time" data-time="">
                              9 ms
                            </span>
                            <span className="ui-pipe__bar">
                              <i />
                            </span>
                          </li>
                          <li
                            className="ui-pipe__step is-run"
                            data-step="kube"
                            style={{ ["--k" as string]: "0.7" }}
                          >
                            <span className="ui-pipe__ico">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-pipe__name">
                              <span
                                className="ui-pipe__tool"
                                aria-hidden="true"
                              >
                                <img
                                  src="assets/icons/kubernetes.svg"
                                  alt=""
                                  width="13"
                                  height="13"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </span>
                              <span className="ui-pipe__nm">Scale</span>
                            </span>
                            <span className="ui-pipe__time" data-time="14 ms">
                              14 ms
                            </span>
                            <span className="ui-pipe__bar">
                              <i />
                            </span>
                          </li>
                          <li className="ui-pipe__step" data-step="tsdb">
                            <span className="ui-pipe__ico">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-pipe__name">
                              <span
                                className="ui-pipe__tool"
                                aria-hidden="true"
                              >
                                <img
                                  src="assets/icons/timescale.svg"
                                  alt=""
                                  width="13"
                                  height="13"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </span>
                              <span className="ui-pipe__nm">Store</span>
                            </span>
                            <span className="ui-pipe__time" data-time="18 ms">
                              Queued
                            </span>
                            <span className="ui-pipe__bar">
                              <i />
                            </span>
                          </li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card card--row">
                <h3>Mining 4.0 Digital Twin</h3>
                <p>
                  ISA-95 edge-to-cloud ESP32 mesh network with OTA updates and
                  Secure Boot.
                </p>
                <a
                  className="card__link link"
                  href="https://github.com/nayan100/mining-4.0-digital-twin-poc"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View ISA-95 twin
                </a>
                <div
                  className="panel panel--flush"
                  data-fx="silk-folds"
                  data-fx-seed="202"
                  data-fx-palette={CARD_LIT_PALETTE}
                  data-dg-still=""
                >
                  <div
                    className="dg"
                    data-diagram={MINING_DIAGRAM_JSON}
                    data-dg-still=""
                  />
                </div>
              </article>

              <article className="card card--row" id="proj-misra">
                <h3>Safety-Critical Firmware Audits</h3>
                <p>
                  Deterministic 60-second MISRA-C:2012 audits and IEC 62304
                  firmware modernization.
                </p>
                <a
                  className="card__link link"
                  href="https://github.com/nayan100/safety-critical-automation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View audit trace
                </a>
                <div
                  className="panel panel--flush"
                  data-fx="silk-folds"
                  data-fx-seed="303"
                  data-fx-palette={CARD_LIT_PALETTE}
                  role="img"
                  aria-label="Deterministic 60-second MISRA-C terminal audit trace"
                >
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit">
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
                          <span className="ui-term__title">
                            safety-automation
                          </span>
                          <span className="ui-meta">cli</span>
                        </div>
                        <div className="ui-term__screen" data-term-screen>
                          <div className="ui-term__track" data-term-track>
                            <div className="ui-term__ln ui-term__cmd">
                              <span className="ui-term__cwd">~/firmware</span>
                              <span className="ui-term__sig">$</span>
                              <span className="ui-term__typed">
                                misra-audit --iec62304
                              </span>
                            </div>
                            <div className="ui-term__ln ui-term__meter">
                              <span
                                className="ui-term__bar"
                                style={{ ["--p" as string]: "1" }}
                              >
                                <i />
                              </span>
                              <span className="ui-term__count">
                                4 of 4 modules
                              </span>
                            </div>
                            <div className="ui-term__ln ui-term__log">
                              <svg
                                className="ui-term__tick"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">
                                can/rx_isr.c
                              </span>
                              <span className="ui-term__n">32 rules</span>
                              <span className="ui-term__t">12 s</span>
                            </div>
                            <div className="ui-term__ln ui-term__log">
                              <svg
                                className="ui-term__tick"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                              <span className="ui-term__path">
                                hsm/boot_verify.c
                              </span>
                              <span className="ui-term__n">44 rules</span>
                              <span className="ui-term__t">18 s</span>
                            </div>
                            <div className="ui-term__ln ui-term__done">
                              <span className="ui-term__ok">
                                <svg viewBox="0 0 16 16" aria-hidden="true">
                                  <path d="m4.5 8.3 2.4 2.4 4.6-5" />
                                </svg>
                              </span>
                              <b>Passed</b>
                              <span className="ui-term__dim">in 60s</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Screen 4: Dealt Moment (liquid-type) + Core Telemetry Hub Diagram */}
        <section className="section" id="impact" aria-labelledby="impact-h">
          <div className="wrap">
            <div
              data-moment="liquid-type"
              className="section-head"
              style={{ maxWidth: "none" }}
            >
              <h2 id="impact-h" className="mo-lt__type">
                Telemetry architecture for industrial scale
              </h2>
              <p>
                Agentic verification workflows cut firmware review latency by
                60% and raise system delivery efficiency by 70% without relaxing
                MISRA-C or AIS-140 bounds.
              </p>
            </div>

            <div className="frame fill frame--diagram">
              <div className="dg" data-diagram={STACK_HUB_DIAGRAM_JSON} />
            </div>
          </div>
        </section>

        {/* Screen 5: Engineering Career Trajectory & Verified Tooling */}
        <section
          className="section ground-surface"
          id="trajectory"
          aria-labelledby="traj-h"
        >
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5">
                <h2 id="traj-h">Engineering career trajectory</h2>
                <p
                  className="t-lead"
                  style={{ marginTop: "var(--s-4)", color: "var(--ink)" }}
                >
                  Five years scaling from intern to VP of Technology, shipping
                  production hardware and cloud telemetry.
                </p>
                <p style={{ marginTop: "var(--s-3)" }}>
                  <a className="link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    Inspect GitHub repositories
                  </a>
                </p>
                <div className="rows">
                  <div className="rows__item">
                    <div className="rows__meta">2025 – PRESENT</div>
                    <div className="rows__body">
                      <h3>Vyomchara Mining 4.0 Systems</h3>
                      <p>
                        IIT Dhanbad incubated. Leading Mining 4.0 mesh digital
                        twins, 5G infrastructure, Secure Boot, and HSM security.
                      </p>
                    </div>
                  </div>
                  <div className="rows__item">
                    <div className="rows__meta">2020 – 2025</div>
                    <div className="rows__body">
                      <h3>TrackX Fleet Telemetry Engine</h3>
                      <p>
                        Scaled from intern to VP of Technology. Managed 100k+
                        concurrent vehicles at 99.9% uptime and AIS-140 delivery.
                      </p>
                    </div>
                  </div>
                  <div className="rows__item">
                    <div className="rows__meta">STANDARDS</div>
                    <div className="rows__body">
                      <h3>MISRA-C and AIS-140 Standards</h3>
                      <p>
                        MISRA-C:2012, ISA-95 industrial control, AIS-140
                        telematics, and IEC 62304 compliance verification.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="span-6 start-7 stack-frame ic-dark frame"
                data-visual=""
                role="img"
                aria-label="Production stack tools: Go, Kubernetes, Kafka, TimescaleDB, ESP32 Mesh, and MISRA-C"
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
                      <div className="ic-row__title">Go</div>
                      <div className="ic-row__meta">High-concurrency ingest</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      AIS-140
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/kubernetes.svg"
                        alt="Kubernetes"
                        width="40"
                        height="39"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">Kubernetes</div>
                      <div className="ic-row__meta">Cluster orchestration</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      99.9%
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
                      <div className="ic-row__title">Apache Kafka</div>
                      <div className="ic-row__meta">100k+ vehicle broker</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      Stream
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/timescale.svg"
                        alt="TimescaleDB"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">TimescaleDB</div>
                      <div className="ic-row__meta">Time-series storage</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      14 ms
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/espressif.svg"
                        alt="Espressif"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">ESP32 Mesh</div>
                      <div className="ic-row__meta">Edge firmware nodes</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      ISA-95
                    </span>
                  </div>
                  <div className="ic-row">
                    <span className="ic-tile">
                      <img
                        className="ic"
                        src="assets/icons/c.svg"
                        alt="C"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="ic-row__main">
                      <div className="ic-row__title">MISRA-C:2012</div>
                      <div className="ic-row__meta">Safety-critical audits</div>
                    </div>
                    <span className="ic-row__end ic-state ic-state--on">
                      60 s
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Screen 6: Close + Dark Footer */}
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
                  Edge-to-cloud telemetry, hardware security, and deterministic
                  audits built for 99.9% uptime.
                </p>
              </div>
              <a className="btn btn--primary" href="#projects">
                Explore Projects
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
                  Nayan Hazarika
                </a>
                <p className="footer__lede">
                  Engineering edge-to-cloud autonomy at industrial scale.
                </p>
              </div>
              <div className="span-2 footer__col">
                <h3>Architecture</h3>
                <ul>
                  <li>
                    <a href="#architecture">Telemetry console</a>
                  </li>
                  <li>
                    <a href="#impact">Automation metrics</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Projects</h3>
                <ul>
                  <li>
                    <a
                      href="https://github.com/nayan100/reference-ais140-scale"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      AIS-140 Telemetry
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/nayan100/mining-4.0-digital-twin-poc"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Mining 4.0 Twin
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/nayan100/safety-critical-automation"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Safety Automation
                    </a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Trajectory</h3>
                <ul>
                  <li>
                    <a href="#trajectory">Vyomchara</a>
                  </li>
                  <li>
                    <a href="#trajectory">TrackX</a>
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
              <span>&copy; 2026 Nayan Moni Hazarika</span>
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
