import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { AuthProvider } from "@/components/auth-provider";
import { Header } from "@/components/header";
import { APP_VERSION_LABEL } from "@/lib/version";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lehimhane — Elektronik Forum",
  description:
    "Arduino, Raspberry Pi, STM32 ve hobi elektronik topluluğu. Konu aç, paylaş, rütbe kazan.",
  icons: {
    icon: [{ url: "/brand/lehimhane-logo.png", type: "image/png" }],
    apple: [{ url: "/brand/lehimhane-logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} ${plexSans.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <AuthProvider>
          <Header />
          <main className="shell page flex-1">{children}</main>
          <footer className="shell site-footer">
            <span className="site-footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/lehimhane-logo.png"
                alt=""
                className="footer-logo"
                width={28}
                height={28}
              />
              Lehimhane — elektronikçiler ve hobiciler için forum.
            </span>
            <span className="site-version" title="Uygulama sürümü">
              {APP_VERSION_LABEL}
            </span>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
