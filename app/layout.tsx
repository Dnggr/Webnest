import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { propertyId, widgetId } = site.tawk;
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        {children}
      </body>
      {propertyId && widgetId && (
        <Script
          src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
          strategy="lazyOnload"
        />
      )}
    </html>
  );
}
