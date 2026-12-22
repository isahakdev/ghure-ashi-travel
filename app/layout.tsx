import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ঘুরে আসি ট্রাভেলস | বাংলাদেশ ভ্রমণ প্যাকেজ",
  description:
    "কক্সবাজার, সাজেক, সেন্টমার্টিন, বান্দরবান, শ্রীমঙ্গল ও সুন্দরবন ভ্রমণের সাশ্রয়ী প্যাকেজ — হোটেল, যাতায়াত ও গাইডসহ।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
