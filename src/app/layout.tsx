import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/*
 * Font files live in the repo, not on Google's CDN.
 *
 * next/font/google fetches typefaces at BUILD time, which makes every deploy
 * depend on fonts.googleapis.com being reachable and un-throttled — it failed
 * three separate builds here. Committing the woff2 makes builds hermetic.
 * Same runtime behaviour: self-hosted, preloaded, no layout shift.
 */
const archivo = localFont({
  src: "../fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

const plexMono = localFont({
  src: "../fonts/IBMPlexMono.woff2",
  variable: "--font-plex-mono",
  weight: "400",
  display: "swap",
});

const description =
  "A Denver web studio. Not one pixel, not one animation, not one line of the stack is decorative — everything is load-bearing, which is why it ships fast and stays fast.";

export const metadata: Metadata = {
  title: "DCO — Nothing here is decorative",
  description,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "DCO — Nothing here is decorative",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="font-display min-h-full flex flex-col">{children}</body>
    </html>
  );
}
