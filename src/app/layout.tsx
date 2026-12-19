import type { Metadata, Viewport } from "next";
import { FAQS } from "../lib/faq";
import { FALLBACK, RELEASES_URL, REPO_URL } from "../lib/releases";
import "./globals.css";

const SITE_URL = "https://chromadeck.github.io";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "ChromaDeck",
      description:
        "Free Windows per-monitor display colour manager for brightness, contrast, gamma, RGB gains, saturation, vibrance, hue, ICC profiles, and DDC/CI backlight.",
      inLanguage: "en",
      publisher: { "@id": "https://miiidev.github.io/#person" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "ChromaDeck",
      url: `${SITE_URL}/`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Windows 10, Windows 11",
      softwareVersion: FALLBACK.tag.replace(/^v/, ""),
      description:
        "Free, open-source per-monitor display colour manager for Windows. Save colour presets and apply, lock, schedule, hotkey, or auto-apply them per display across NVIDIA (NVAPI), AMD (ADLX), Intel (IGCL), and GDI.",
      downloadUrl: FALLBACK.msi?.browser_download_url ?? RELEASES_URL,
      screenshot: `${SITE_URL}/app/dashboard.png`,
      license: "https://opensource.org/license/mit",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Per-monitor colour presets (brightness, contrast, gamma, RGB gains, saturation, vibrance, hue)",
        "Native NVIDIA NVAPI, AMD ADLX, Intel IGCL, and Windows GDI backends",
        "ICC profile support and opt-in DDC/CI hardware backlight control",
        "HDR-aware SDR pause and lock enforcement across reboots and standby",
        "Time-of-day schedules, global hotkeys, per-app auto-apply, and CLI",
      ],
      sameAs: [REPO_URL],
      author: {
        "@type": "Person",
        "@id": "https://miiidev.github.io/#person",
        name: "Ahmad Syahmi",
        alternateName: "miiidev",
        url: "https://miiidev.github.io/",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ChromaDeck: per-monitor colour presets for Windows",
  description:
    "Free Windows per-monitor colour manager. Save brightness, contrast, gamma, RGB, ICC & DDC/CI presets — lock, schedule, hotkey, or auto-apply per display.",
  applicationName: "ChromaDeck",
  authors: [{ name: "Ahmad Syahmi", url: "https://miiidev.github.io/" }],
  creator: "Ahmad Syahmi",
  keywords: [
    "ChromaDeck",
    "Windows colour presets",
    "per-monitor colour manager",
    "monitor calibration Windows",
    "NVAPI",
    "AMD ADLX",
    "Intel IGCL",
    "DDC/CI backlight",
    "ICC profile manager",
    "digital vibrance per monitor",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/chromadeck.png", type: "image/png" },
    ],
    apple: "/chromadeck.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ChromaDeck",
    title: "ChromaDeck: per-monitor colour presets for Windows",
    description:
      "Free per-monitor colour manager for Windows. Save presets and apply, lock, schedule, or auto-apply them per monitor across NVIDIA, AMD, Intel, and standard displays.",
    url: `${SITE_URL}/`,
    images: [
      {
        url: `${SITE_URL}/app/dashboard.png`,
        width: 2880,
        height: 1800,
        alt: "The ChromaDeck preset library interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChromaDeck: per-monitor colour presets for Windows",
    description:
      "Free per-monitor colour manager for Windows. Presets, monitor locking, schedules, hotkeys, and per-app auto-apply across NVIDIA, AMD, Intel, and standard displays.",
    images: [
      {
        url: `${SITE_URL}/app/dashboard.png`,
        alt: "The ChromaDeck preset library interface",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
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
