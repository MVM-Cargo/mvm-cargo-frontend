import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "MVM Group",
  description: "Corporate single-page website for MVM Group.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}