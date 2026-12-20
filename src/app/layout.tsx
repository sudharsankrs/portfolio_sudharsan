import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CursorPixelTrail } from "@/components/CursorPixelTrail";
import { CommandPalette } from "@/components/CommandPalette";
import { CursorCraftButton } from "@/components/CursorCraftButton";
import { SITE } from "@/data/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.fullName} — ${SITE.role}`,
    template: `%s | ${SITE.fullName}`,
  },
  description: SITE.shortBio,
  metadataBase: new URL(SITE.siteUrl),
  openGraph: {
    title: `${SITE.fullName} — ${SITE.role}`,
    description: SITE.shortBio,
    url: SITE.siteUrl,
    siteName: SITE.fullName,
    type: "website",
  },
  icons: {
    icon: SITE.avatar,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <ThemeProvider>
          <CursorPixelTrail />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <CommandPalette />
          <CursorCraftButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
