import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIDA in Hong Kong · 06 Dec 2026",
  icons: { icon: { url: "/assets/brand.webp", type: "image/webp" } },
};

export const viewport: Viewport = {
  themeColor: "#0b1048",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
