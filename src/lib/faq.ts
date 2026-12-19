export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for both the visible FAQ section and FAQPage JSON-LD.
 * Every claim matches the desktop app's documented behaviour.
 */
export const FAQS: readonly FaqItem[] = [
  {
    question: "How do I set different brightness, gamma, or vibrance per monitor on Windows?",
    answer:
      "ChromaDeck lists each connected display by model and serial number in its own calibration bay. Build a preset in Preset Studio with brightness, contrast, gamma, RGB gains, saturation, vibrance, or hue, then click to apply immediately on single-monitor setups, drag it onto a bay, or choose the target display in the Apply dialog.",
  },
  {
    question: "Which GPUs and Windows versions does ChromaDeck support?",
    answer:
      "ChromaDeck runs on Windows 10 and Windows 11 (x64). It uses native per-GPU backends — NVIDIA NVAPI, AMD ADLX, and Intel IGCL — per physical display, and falls back to Windows GDI on standard displays. There is no macOS or Linux build.",
  },
  {
    question: "How do I stop Windows or games from resetting my monitor colour profile?",
    answer:
      "Applied presets stay enforced automatically. You can also lock a monitor in ChromaDeck to pause schedules and per-app auto-apply while keeping that preset enforced across games, driver updates, reboots, or standby wakes.",
  },
  {
    question: "Does ChromaDeck work with Windows 11 HDR and Auto Color Management (ACM)?",
    answer:
      "Yes. ChromaDeck detects active HDR and Windows 11 Auto Color Management per display. When HDR is enabled on a monitor, ChromaDeck pauses SDR presets on that screen cleanly instead of fighting the HDR pipeline, and resumes when you return to SDR.",
  },
  {
    question: "Can ChromaDeck control my monitor's physical backlight and ICC profiles?",
    answer:
      "Yes. Presets can include an ICC profile alongside colour curves, as well as opt-in DDC/CI hardware backlight control for compatible monitors. Pressing Reset restores both driver colour curves and session DDC/CI backlight back to defaults.",
  },
  {
    question: "Can presets switch automatically by time of day or active app?",
    answer:
      "Yes. ChromaDeck's unified Automation hub brings together time-of-day schedules, global hotkeys, per-app auto-apply, and a scriptable CLI. It can also start with Windows and run from the system tray with per-monitor preset menus.",
  },
];
