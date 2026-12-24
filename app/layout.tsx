import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#050f12" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Ghure Ashi Travels | Bangladesh Travel Packages",
  description:
    "Affordable travel packages for Cox's Bazar, Sajek, Saint Martin, Bandarban, Sreemangal and the Sundarbans — with hotel, transport and guide.",
  openGraph: {
    title: "Ghure Ashi Travels | Bangladesh Travel Packages",
    description:
      "Clouds, hills and sea — travel Bangladesh without worry. Hotel, transport, guide and food in one complete package.",
    url: "https://isahakdev.github.io/ghure-ashi-travel/",
    siteName: "Ghure Ashi Travels",
    type: "website",
    images: [{ url: "https://isahakdev.github.io/ghure-ashi-travel/images/coxs-bazar.svg", alt: "Sunset on Cox's Bazar sea beach" }],
  },
  twitter: { card: "summary_large_image", title: "Ghure Ashi Travels", description: "Bangladesh travel packages with hotel, transport and guide." },
};

// Runs before first paint: apply the saved theme (or the device's night-mode
// preference) so dark visitors never see a light flash.
const themeInit = `(function(){try{var t=localStorage.getItem("ghure-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
