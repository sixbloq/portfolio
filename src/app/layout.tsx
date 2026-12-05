import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Developer & Cybersecurity`,
    template: `%s · ${site.name}`,
  },
  description:
    "Portafolio bilingüe de desarrollo y ciberseguridad: proyectos, writeups, experiencia y blog. Built with Next.js.",
  keywords: [
    "portafolio",
    "portfolio",
    "desarrollador",
    "developer",
    "ciberseguridad",
    "cybersecurity",
    "Next.js",
    "Python",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.name} · Developer & Cybersecurity`,
    description:
      "Proyectos, writeups, experiencia y blog de desarrollo y ciberseguridad.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
