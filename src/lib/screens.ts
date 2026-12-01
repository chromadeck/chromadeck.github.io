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
    alt: "Three monitor calibration bays. LG UltraGear (NVAPI) shows Warm Cinema pinned. Dell U2723QE (ADLX) shows ACM and an empty drop bay. BenQ PD2700U (IGCL) flags active HDR with SDR presets paused.",
    body: "One calibration bay per physical display, with its serial, GPU backend, HDR/ACM status, and live colour strip. Drag any preset straight onto a bay.",
    chips: ["NVAPI · ADLX · IGCL", "HDR & ACM aware", "Identify", "Pin"],
  },
  {
    id: "editor",
    title: "Preset Studio",
    hue: "#818cf8",
    src: "/app/editor.png",
    w: 2280,
    h: 1640,
    width: "min(760px, calc((100vh - 310px) * 1.39))",
    alt: "Split-pane Preset Studio editing Low Blue. Live 10-swatch original and adjusted previews sit beside bipolar curve sliders, per-channel RGB gains, and opt-in DDC/CI physical backlight.",
    body: "Gamma, brightness, contrast, vibrance, saturation, hue, per-channel RGB gains, and opt-in DDC/CI hardware backlight — with a live 10-swatch curve preview.",
    chips: ["RGB gains", "DDC/CI backlight", "Live preview", "ICC profile"],
  },
  {
    id: "apply",
    title: "Apply",
    hue: "#5eead4",
    src: "/app/apply.png",
    w: 1120,
    h: 1028,
    width: "min(520px, calc((100vh - 310px) * 1.09))",
    alt: "Apply dialog for Photo - Vibrant. LG UltraGear (NVAPI) is selected with full capability readout, alongside Dell (ADLX) and BenQ (IGCL), plus Apply to all and Pin checkboxes.",
    body: "Capabilities resolve per physical GPU backend before writing. Target one monitor, apply to every connected display, or pin for automatic enforcement.",
    chips: ["Per-GPU capabilities", "Apply to all", "Pin enforcement"],
  },
  {
    id: "library",
    title: "Library",
    hue: "#22d3ee",
    src: "/app/library.png",
    w: 2132,
    h: 1504,
    width: "min(780px, calc((100vh - 310px) * 1.42))",
    alt: "Preset library with 8-swatch optical spectrum cards for sRGB Standard, Low Blue, Vibrant, and Photo Pro, plus category filter, sort, search, Import/Export, and Grid/Carousel toggle.",
    body: "Every preset cartridge previews its 8-swatch optical spectrum, active schedules, hotkeys, and backlight level. Filter, sort, search, or share .chromadeck.json bundles.",
    chips: ["Search & sort", "Schedules", "Import / Export", "Grid & carousel"],
  },
];
