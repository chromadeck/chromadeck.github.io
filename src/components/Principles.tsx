"use client";
import { Reveal } from "./Reveal";

/**
 * Principles: what ChromaDeck does and does not do, set as a dense
 * definition list. Every claim matches the desktop app's behaviour. Nothing
 * here adds OS support, GPU support or performance numbers the app lacks.
 */
const PRINCIPLES = [
  {
    title: "One monitor at a time",
    body: "A preset targets one physical display. ChromaDeck lists each monitor by name and serial, offline ones included. Identify shows which entry is which screen.",
  },
  {
    title: "Native per-GPU paths",
    body: "ChromaDeck drives NVIDIA (NVAPI), AMD (ADLX), and Intel (IGCL) directly per physical display, with Windows GDI as fallback.",
  },
  {
    title: "Locked means locked",
    body: "Windows and other apps can overwrite the colour ramp. ChromaDeck keeps presets enforced automatically, lets you lock a monitor to pause automation, and pauses cleanly while HDR is active.",
  },
  {
    title: "Defaults stay reachable",
    body: "Reset restores driver curves and session DDC/CI backlight to defaults. Monitor Details reads back live hardware state or clears ICC profiles.",
  },
  {
    title: "Runs from the tray",
    body: "ChromaDeck can start with Windows and stays out of your way in the system tray, with per-monitor preset menus, global hotkeys, and a scriptable CLI.",
  },
  {
    title: "Free and open source",
    body: "MIT licensed. The source, the issue tracker and every release are on GitHub.",
  },
];

export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="principles-title" className="t-h1 max-w-[14ch] text-foreground">
            A short list of rules.
          </h2>
          <p className="t-body mt-5 max-w-[40ch] text-muted">
            Windows 10 and 11, x64 only. No macOS or Linux build. HDR-aware SDR pause and opt-in
            DDC/CI physical backlight control.
          </p>
        </div>

        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} staggerMs={(i % 2) * 60}>
              <dt className="text-[var(--t-md)] font-semibold text-foreground">{p.title}</dt>
              <dd className="mt-2 text-[var(--t-sm)] leading-relaxed text-muted">{p.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
