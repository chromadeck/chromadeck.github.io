import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChromaDeck: per-monitor colour presets for Windows",
  description:
    "ChromaDeck is a free per-monitor display colour manager for Windows. Save colour presets for brightness, contrast, gamma, RGB gains, saturation, vibrance, hue, ICC profiles, and DDC/CI backlight — then apply, pin, schedule, hotkey, or auto-apply them per monitor.",
  openGraph: {
    type: "website",
    siteName: "ChromaDeck",
    title: "ChromaDeck: per-monitor colour presets for Windows",
    description:
      "Free per-monitor colour manager for Windows. Save presets and apply, pin, schedule, or auto-apply them per monitor across NVIDIA, AMD, Intel, and standard displays.",
    url: "https://chromadeck.github.io/",
    images: [
      {
        url: "https://chromadeck.github.io/app/dashboard.png",
        alt: "The ChromaDeck preset library interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChromaDeck: per-monitor colour presets for Windows",
    description:
      "Free per-monitor colour manager for Windows. Presets, pinning, schedules, hotkeys, and per-app auto-apply across NVIDIA, AMD, Intel, and standard displays.",
    images: ["https://chromadeck.github.io/app/dashboard.png"],
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  themeColor: "#060608",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning on <html>: MotionProvider mirrors the
    // reduced-motion preference onto this element, and browser extensions
    // routinely inject attributes here before React hydrates. Neither is a
    // render mismatch, so suppressing the warning on this one node is correct.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://chromadeck.github.io/" />
        <link rel="icon" type="image/png" href="/chromadeck.png" />
        <link rel="apple-touch-icon" href="/chromadeck.png" />
      </head>
      {/* Same reason on <body>: extensions such as ColorZilla add attributes
          (cz-shortcut-listen) here before hydration. This only silences
          attribute differences on <body> itself, not on its children. */}
      <body className="bg-background text-foreground antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
