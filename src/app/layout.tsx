import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Loader } from "@/components/layout/Loader";
import { Providers } from "@/components/layout/Providers";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

// Headings: a classical serif with the feel of an old printed storybook
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Body text: a calm, readable sans
const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

// Handwritten annotations in the margins
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "CASITA — A Family Retreat & Workshop Centre",
    template: "%s · CASITA",
  },
  description:
    "CASITA is an interior design thesis reimagining family therapy as a home: an approachable, interactive retreat and workshop centre where families heal together.",
};

export const viewport: Viewport = {
  themeColor: "#f2e8d9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${dmSans.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script
          // Marks returning visitors before first paint so the intro is skipped without a flash
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("casita-intro-seen")==="1")document.documentElement.dataset.introSeen="1"}catch(e){}`,
          }}
        />
      </head>
      <body className="grain min-h-screen">
        <Providers>
          <Loader />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
