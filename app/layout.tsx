import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ghure Ashi Travels | Bangladesh Travel Packages",
  description:
    "Affordable travel packages for Cox's Bazar, Sajek, Saint Martin, Bandarban, Sreemangal and the Sundarbans — with hotel, transport and guide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
