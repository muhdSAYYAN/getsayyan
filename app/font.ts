import localFont from "next/font/local";

// Inter & Mono (self-hosted WOFF2 via next/font/local for reliable Turbopack builds)
export const inter = localFont({
  src: [
    {
      path: "./assets/fonts/inter-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const mono = localFont({
  src: [
    {
      path: "./assets/fonts/cutive-mono-latin.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const geistSans = localFont({
  src: [
    {
      path: "./assets/fonts/geist-sans-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-sans",
  display: "swap",
});

export const geistMono = localFont({
  src: [
    {
      path: "./assets/fonts/geist-mono-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

// Nasalization (local font)
export const nasalization = localFont({
  src: [
    {
      path: "./assets/fonts/nasalization.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-nasalization",
  display: "swap",
});

// Quentine (local font)
export const quentine = localFont({
  src: [
    {
      path: "./assets/fonts/quentin.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-quentine",
  display: "swap",
});

// amber (local font)
export const amber = localFont({
  src: [
    {
      path: "./assets/fonts/Quicksand-Bold.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-amber",
  display: "swap",
});
