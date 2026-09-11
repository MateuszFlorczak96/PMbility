import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pmbility.com"),
  title: "PMbility - Projekty, pasja, życie",
  description:
    "PMbility to osobista przestrzeń Mateusza Florczaka, Project Managera z certyfikatem PMP.",
  openGraph: {
    siteName: "PMbility",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
