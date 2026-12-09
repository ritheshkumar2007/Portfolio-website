import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "[Your Name] — Independent Designer & Engineer",
  description:
    "The personal portfolio of [Your Name], an independent designer and engineer making thoughtful digital products.",
  applicationName: "[Your Name] Portfolio",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090a0d",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
