/** Catalog objects. Every one uses the same label schema: name, fact, controls. */
export type Screen = {
  id: string;
  title: string;
  hue: string;
  src: string;
  w: number;
  h: number;
  /** CSS width of the object on the pan rail. */
  width: string;
  alt: string;
  body: string;
  chips: string[];
};

export const SCREENS: Screen[] = [
  {
    id: "monitors",
    title: "Monitors",
    hue: "#fb923c",
    src: "/app/monitors.png",
    w: 748,
    h: 1584,
    width: "min(340px, calc((100vh - 310px) * 0.472))",
    alt: "Three monitor calibration bays. LG UltraGear (NVAPI) shows Warm Cinema locked. Dell U2723QE (ADLX) shows ACM and an empty drop bay. BenQ PD2700U (IGCL) flags active HDR with SDR presets paused.",
    body: "One calibration bay per physical display, with its serial, GPU backend, HDR/ACM status, and live colour strip. Drag any preset straight onto a bay or lock it to pause automation.",
    chips: ["NVAPI · ADLX · IGCL", "HDR & ACM aware", "Identify", "Lock"],
  },
  {
    id: "editor",
    title: "Preset Studio",
    hue: "#818cf8",
    src: "/app/editor.png",
    w: 2280,
    h: 1640,
    width: "min(760px, calc((100vh - 310px) * 1.39))",
    alt: "Two-tab Preset Studio editing Low Blue. Live 10-swatch original and adjusted previews sit beside core curve sliders, collapsible RGB gains, opt-in DDC/CI physical backlight, and a Triggers tab.",
    body: "Two-tab studio (Color & Triggers) with Live Preview on by default, core curve sliders, and collapsible RGB gains, ICC profile, and opt-in DDC/CI hardware backlight.",
    chips: ["Color & Triggers", "RGB gains", "DDC/CI backlight", "Live preview"],
  },
  {
    id: "apply",
    title: "Apply",
    hue: "#5eead4",
    src: "/app/apply.png",
    w: 1120,
    h: 1028,
    width: "min(520px, calc((100vh - 310px) * 1.09))",
    alt: "Apply dialog for Photo - Vibrant. LG UltraGear (NVAPI) is selected with full capability readout, alongside Dell (ADLX) and BenQ (IGCL), plus Apply to all and Lock monitor checkboxes.",
    body: "Single-monitor setups apply in 1 click with instant undo. On multi-monitor setups, capabilities resolve per GPU backend—apply to one, all, or lock the display.",
    chips: ["Per-GPU capabilities", "Apply to all", "Lock monitor"],
  },
  {
    id: "library",
    title: "Library",
    hue: "#22d3ee",
    src: "/app/library.png",
    w: 2132,
    h: 1504,
    width: "min(780px, calc((100vh - 310px) * 1.42))",
    alt: "Preset library with Optical Specimen cards featuring full-bleed 8-swatch optical headers, inline modified specs, active monitor badges, and collapsed overflow menus.",
    body: "Optical Specimen cartridges keep active presets visible in the catalog with full-bleed 8-swatch headers, inline deltas, search, and .chromadeck.json bundle sharing.",
    chips: ["Optical Specimen", "Search & sort", "Automation", "••• menu"],
  },
];
