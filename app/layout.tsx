import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rays of Hope | Empowering Lives",
  description: "Restoring dignity and building futures for widows, single mothers and orphans through holistic empowerment.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
