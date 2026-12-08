export type ProjectSpec = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  hero: string;
  images: string[];
  tags: string[];
  overview: string[];
  capabilities: string[];
  specs?: ProjectSpec[];
};

export const projects: Project[] = [
  {
    slug: "product-electronics",
    eyebrow: "Product electronics",
    title: "Product Electronics Development",
    summary:
      "End-to-end electronics development for connected products, from schematic and PCB layout through bring-up, validation, and enclosure-ready assembly.",
    hero: "/images/generated/hardware-lab-alt.png",
    images: [
      "/images/generated/clean-hardware-bench.png",
      "/images/generated/electronics-validation-lab.png",
      "/images/hardware-debugging.png",
    ],
    tags: ["Product electronics", "PCB design", "Enclosure integration"],
    overview: [
      "Axion develops custom electronics for products that need to work reliably outside the lab. Our product electronics work covers the full hardware path: defining the board architecture, capturing schematics, laying out the PCB, and carrying the design through prototype builds, bring-up, and production-ready revisions.",
      "A board is only useful once it is inside a finished product, so we design the electronics and the mechanical packaging together. Connector placement, mounting, thermal clearance, and serviceability are planned alongside the circuit, so finished boards fit cleanly into their enclosures and hold up in long-term use.",
    ],
    capabilities: [
      "Schematic capture and multi-layer PCB layout",
      "Impedance-controlled routing for high-speed and RF signal integrity",
      "Wired and wireless connectivity, including Ethernet and radio interfaces",
      "Power regulation and distribution for stable, low-noise operation",
      "Board bring-up, debug, and design revisions",
      "EMC/EMI pre-compliance testing to reduce certification risk",
      "Enclosure CAD built around connector access, thermal clearance, and serviceability",
      "Build-ready documentation for fabrication and assembly",
    ],
    specs: [
      { label: "Design scope", value: "Board architecture, schematic capture, PCB layout, and enclosure integration" },
      { label: "Connectivity", value: "Wired Ethernet and wireless radio interfaces" },
      { label: "Validation", value: "Bring-up, functional debug, and EMC/EMI pre-compliance testing" },
      { label: "Deliverables", value: "Fabrication files, assembly documentation, and enclosure CAD" },
    ],
  },
  {
    slug: "drone-prototype",
    eyebrow: "Prototype controls",
    title: "Custom Quadcopter and Flight Computer",
    summary:
      "A ground-up build combining a custom quadcopter airframe and flight-control system with an independently designed flight-computer PCB — both engineered and built in-house.",
    hero: "/images/projects-polished/drone-field-wide.png",
    images: [
      "/images/projects-polished/drone-field-close.png",
      "/images/real-projects/flight-computer-pcb-bench.png",
      "/images/projects-polished/drone-internal-hardware-slice.png",
    ],
    tags: ["Prototype", "Control systems", "Custom avionics"],
    overview: [
      "This project involved designing, building, and programming a custom quadcopter from the ground up — its own flight-control hardware, firmware, CAD-modeled frame, and telemetry interface, rather than a commercial flight-controller kit. A companion 2-axis PID stabilization rig helped work out the control approach before it went into the quadcopter.",
      "Alongside the airframe, we designed a custom 4-layer flight-computer PCB from the ground up: an STM32F407-based board integrating a 6-axis IMU, barometric and GPS sensing, 915 MHz LoRa telemetry, onboard data logging, and power management. The design was validated through independent power, sensor, and radio test modules before final integration.",
    ],
    capabilities: [
      "Custom embedded flight-controller hardware design",
      "Custom flight-control firmware and motor/ESC control",
      "IMU-based attitude sensing and sensor fusion",
      "Cascaded PID stabilization and control tuning",
      "Custom mechanical design and CAD-modeled airframe",
      "Custom 4-layer avionics PCB design around an STM32F407 MCU",
      "RF-aware layout for 915 MHz LoRa telemetry",
      "Power system design: LiPo charging, regulation, and low-EMI distribution",
      "Flight testing, telemetry visualization, and iterative tuning",
    ],
    specs: [
      { label: "Airframe", value: "Fully custom CAD-modeled frame, flight-control firmware, and telemetry interface (non-kit)" },
      { label: "Control approach", value: "Cascaded PID with real-time IMU feedback, validated on a dedicated 2-axis stabilization rig" },
      { label: "Flight computer MCU", value: "STM32F407VGT6, 100-pin LQFP" },
      { label: "Avionics board", value: "4-layer PCB, approximately 35 × 80 mm" },
      { label: "Telemetry", value: "915 MHz LoRa radio link" },
      { label: "Status", value: "Prototype" },
    ],
  },
  {
    slug: "ground-station",
    eyebrow: "Prototype systems",
    title: "Telemetry Ground Station",
    summary:
      "A prototype ground station that receives, decodes, and visualizes live telemetry over a custom 915 MHz LoRa radio link, giving real-time visibility into a remote system's position, sensor data, and status.",
    hero: "/images/projects-polished/ground-station-console.png",
    images: [
      "/images/projects-polished/ground-station-dashboard.png",
      "/images/real-projects/ground-station-cad.jpg",
      "/images/real-projects/groundstation.jpg",
    ],
    tags: ["Prototype", "RF telemetry", "Dashboard software"],
    overview: [
      "Built as a prototype telemetry system, the ground station receives, decodes, and visualizes live data from a remote system in real time — displaying position, velocity, sensor readings, and system status as they come in, rather than after the fact.",
      "The data path runs from onboard sensors through a custom 915 MHz LoRa radio link to a ground-based receiver, then through a Flask backend into a React dashboard. That path meant the work went well beyond building a GUI: it spanned RF communications, telemetry packet handling and decoding, communications reliability and error detection, backend and frontend development, GPS tracking, data logging, and real-time visualization.",
    ],
    capabilities: [
      "RF telemetry reception over a custom 915 MHz LoRa link",
      "Telemetry packet decoding with communications reliability and error detection",
      "Backend development for real-time data handling (Flask)",
      "Front-end dashboard development for live visualization (React)",
      "GPS position tracking and mapping",
      "Data logging for post-test analysis",
      "Real-time monitoring during field test operations",
    ],
    specs: [
      { label: "Link", value: "Custom 915 MHz LoRa telemetry" },
      { label: "Backend", value: "Flask" },
      { label: "Frontend", value: "React" },
      { label: "Data displayed", value: "Position, velocity, sensor readings, system status" },
      { label: "Use case", value: "Real-time field test monitoring" },
      { label: "Status", value: "Prototype" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
