import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Studio Ridho — Website & Aplikasi untuk Bisnis",
    template: "%s | Studio Ridho",
  },
  description:
    "Studio Ridho membangun website dan aplikasi untuk bisnis Indonesia: website profil, katalog produk, POS, inventory, dan aplikasi internal. Dikerjakan langsung oleh Ridho Wahyu.",
  applicationName: "Studio Ridho",
  authors: [{ name: "Ridho Wahyu" }],
  creator: "Studio Ridho",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  openGraph: {
    title: "Studio Ridho — Website & Aplikasi untuk Bisnis",
    description:
      "Website dan aplikasi yang dirancang dari kebutuhan bisnis, dikerjakan langsung oleh Ridho Wahyu.",
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    images: [
      {
        url: "/og-studio-ridho.png",
        width: 1200,
        height: 630,
        alt: "Studio Ridho — website dan aplikasi untuk bisnis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Ridho — Website & Aplikasi untuk Bisnis",
    description: "Website dan aplikasi yang dirancang dari kebutuhan bisnis.",
    images: ["/og-studio-ridho.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0C0F",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${archivo.variable} ${newsreader.variable} ${jetbrains.variable}`}
    >
      <body>
        {children}
        {process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" && <Analytics />}
        {process.env.NEXT_PUBLIC_SPEED_INSIGHTS_ENABLED === "true" && <SpeedInsights />}
      </body>
    </html>
  );
}
