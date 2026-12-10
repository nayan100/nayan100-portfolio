export interface ShowcaseProject {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  specs: string[];
  ctaLabel: string;
  ctaHref: string;
  external: boolean;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  proofSrc: string;
  proofAlt: string;
  posterWidth: number;
  posterHeight: number;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "smartroom",
    tabLabel: "SmartRoom",
    title: "SmartRoom & Edge Zero-Trust Twin",
    summary:
      "Production edge digital twin bridging Sparkplug B and Kafka (QoS 1 critical alerts, QoS 0 heartbeats) behind CA-signed X.509 mTLS + HSM hardware keys, Docker, and K3s.",
    specs: [
      "Sparkplug B (spBv1.0) -> Kafka & TimescaleDB",
      "mTLS / X.509 PKI + HSM + IEC 62443 proxy",
      "K3s (--device=/dev/ttyUSB*) & signed A/B OTA",
    ],
    ctaLabel: "Inspect SmartRoom repo",
    ctaHref: "https://github.com/VYOM-IoT/digitaltwin",
    external: true,
    videoSrc: "/projects/videos/smartroom.mp4",
    posterSrc: "/projects/posters/smartroom.jpg",
    posterAlt: "SmartRoom Digital Twin operations console showing mining zone sensors and interlocks",
    proofSrc: "/projects/proof-mtls-pki-mesh.webp",
    proofAlt: "Zero-trust Sparkplug B mTLS X.509 PKI and K3s edge node console proof",
    posterWidth: 1280,
    posterHeight: 720,
  },
  {
    id: "vyomvoxel",
    tabLabel: "VyomVoxel",
    title: "Secure Inspection & Optical Rig",
    summary:
      "Enforces per-device CA-signed X.509 mTLS over Mosquitto MQTT, synchronized Redis state buffers, PostgreSQL audit records, and 12-bit PCA9685 PWM control.",
    specs: [
      "Mosquitto MQTT w/ CA-signed X.509 mTLS",
      "Redis state store & PostgreSQL audit logs",
      "ESP32 microsecond stepper & PCA9685 PWM",
    ],
    ctaLabel: "Inspect VyomVoxel repo",
    ctaHref: "https://github.com/VYOM-IoT/vyomvoxel",
    external: true,
    videoSrc: "/projects/videos/vyomvoxel.mp4",
    posterSrc: "/projects/posters/vyomvoxel.jpg",
    posterAlt: "VyomVoxel dark hardware control dashboard with 12-bit PWM and axis controls",
    proofSrc: "/projects/posters/vyomvoxel.jpg",
    proofAlt: "VyomVoxel dual-axis motion and PCA9685 PWM optical control interface",
    posterWidth: 1280,
    posterHeight: 720,
  },
  {
    id: "dvrserver",
    tabLabel: "DVR V2",
    title: "360° Vehicular DVR & IMU-NavIC Link",
    summary:
      "Streams edge WebRTC over 5G and GSM under mTLS hardware authentication while fusing 9-DOF IMU kinematics and NavIC GNSS frames via Sparkplug B Protobufs.",
    specs: [
      "Node.js WebSockets & Sparkplug B spBv1.0",
      "9-DOF IMU & NavIC GNSS fusion pipeline",
      "WebRTC over 5G/GSM w/ hardware mTLS",
    ],
    ctaLabel: "Inspect Commander V2 repo",
    ctaHref: "https://github.com/nayan100/dvrserver-v2",
    external: true,
    videoSrc: "/projects/videos/dvrserver.mp4",
    posterSrc: "/projects/posters/dvrserver.jpg",
    posterAlt: "DVR Commander V2 cockpit displaying Bengaluru fleet map and Jetson unit diagnostics",
    proofSrc: "/projects/posters/dvrserver.jpg",
    proofAlt: "DVR Commander V2 live 5G WebRTC vehicular video and NavIC GNSS console",
    posterWidth: 1280,
    posterHeight: 720,
  },
  {
    id: "fms",
    tabLabel: "FleetPulse",
    title: "CQRS Fleet Core & Indoor IPS Stack",
    summary:
      "Ingests 5,000+ concurrent telemetry messages/sec via EMQX + AWS MSK (architected for 1M+ devices), pairing Go Core gRPC (TimescaleDB + PostGIS) with a Node.js GraphQL BFF.",
    specs: [
      "EMQX + AWS MSK (5,000+ msg/s -> 1M+ cap)",
      "CQRS Go gRPC Core & Node.js GraphQL/WS BFF",
      "PyFlink anomaly alerts, Prometheus & Grafana",
    ],
    ctaLabel: "Inspect FleetPulse repo",
    ctaHref: "https://github.com/nayan100/fleet-management-system",
    external: true,
    videoSrc: "/projects/videos/fms.mp4",
    posterSrc: "/projects/posters/fms.jpg",
    posterAlt: "FleetPulse Mission Control cockpit tracking five Bangalore arterial fleet vehicles",
    proofSrc: "/projects/proof-fms-cqrs-ips.webp",
    proofAlt: "FleetPulse CQRS gRPC microservice latency, AWS MSK lag, and TTDF BLE/Wi-Fi IPS solver proof",
    posterWidth: 1280,
    posterHeight: 720,
  },
  {
    id: "trackxgps",
    tabLabel: "TrackX",
    title: "TrackX 100K+ Telematics & AIS-140 Core",
    summary:
      "Scaled production ingestion to 100K+ connected vehicles at 99.9% uptime SLA on AWS ECS/EKS, cutting PostGIS geofence latency by 50% with composite GIN indexes and partitioned tables.",
    specs: [
      "100K+ active trackers · 99.9% SLA on AWS",
      "Raw TCP/UDP binary, hex & ASCII decoders",
      "AIS-140 compliance, Fuel, TPMS, Load & RFID",
    ],
    ctaLabel: "Visit TrackX GPS",
    ctaHref: "https://trackxgps.com",
    external: true,
    videoSrc: "/projects/videos/trackxgps.mp4",
    posterSrc: "/projects/posters/trackxgps.jpg",
    posterAlt: "TrackX GPS product showcase with connected vehicle mobile app tracking",
    proofSrc: "/projects/proof-trackx-ais140.webp",
    proofAlt: "TrackX 100K+ AIS-140 hardware decoder stream and PostGIS -50% latency EXPLAIN proof",
    posterWidth: 1280,
    posterHeight: 720,
  },
];
