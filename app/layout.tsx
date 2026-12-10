import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vespero | For those who chase the horizon",
  description:
    "Vespero is a clothing brand built around continuous pursuit, adventure, and forward momentum. Launching with shirts. Website coming soon.",
  metadataBase: new URL("https://vespero.co"),
  openGraph: {
    title: "Vespero | For those who chase the horizon",
    description:
      "A clothing brand built around continuous pursuit. Launching with shirts. Website coming soon.",
    images: ["/images/horizon.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${geistMono.variable} bg-background h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
