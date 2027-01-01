import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Cursor from "@/components/cursor";
import LenisProvider from "@/components/lenis-provider";
import MotionProvider from "@/components/motion-provider";
import ScrollProgress from "@/components/scroll-progress";
import { getSiteSettings, getAllEvents } from "@/sanity/lib/queries";
import JsonLd from "@/components/json-ld";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/seo";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const BASE_URL = "https://take-your-gloves.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Take Your Gloves : rallyes et trackdays en Alsace",
    template: "%s | Take Your Gloves",
  },
  description:
    "Rallyes touristiques, trackdays, roulage sur glace et road trips en voiture de sport, au départ de l'Alsace. Découvrez les 9 dates 2027 et réservez.",
  keywords: [
    "rallye touristique Alsace",
    "trackday Alsace",
    "sortie voiture de sport",
    "événement automobile Strasbourg",
    "Take Your Gloves",
    "roulage sur glace",
    "road trip automobile",
    "communauté automobile Alsace",
    "voiture de sport Grand Est",
    "rallye Strasbourg",
  ],
  authors: [{ name: "Take Your Gloves" }],
  creator: "Take Your Gloves",
  publisher: "Take Your Gloves",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: BASE_URL,
    siteName: "Take Your Gloves",
    title: "Take Your Gloves : rallyes et trackdays en Alsace",
    description:
      "Rallyes touristiques, trackdays et sorties conviviales en voiture de sport. Vivez le plaisir de conduire en Alsace et Grand Est.",
    images: [
      {
        url: "/images/ardennes-chateau-parade.jpg",
        width: 1200,
        height: 630,
        alt: "Take Your Gloves, événements automobiles en Alsace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Take Your Gloves : rallyes et trackdays en Alsace",
    description:
      "Rallyes touristiques, trackdays et sorties conviviales en voiture de sport en Alsace.",
    images: ["/images/ardennes-chateau-parade.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, events] = await Promise.all([getSiteSettings(), getAllEvents()]);
  const logoUrl = settings?.logoUrl ?? "/images/logo-rond-transparent.webp";

  return (
    <html lang="fr" className={`${geist.variable} h-full antialiased`}>
      <head>
        <JsonLd
          data={[
            organizationJsonLd({
              // Google affiche le logo sur fond blanc : version avec fond
              logoUrl: settings?.logoUrl ?? "/images/logo-rond.webp",
              phone: settings?.phone,
              facebookUrl: settings?.facebookUrl ?? "https://www.facebook.com/TakeYourGlovesEvent/",
              instagramUrl: settings?.instagramUrl,
            }),
            webSiteJsonLd(),
          ]}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased">
        <a
          href="#contenu"
          className="sr-only fixed left-4 top-4 z-[100000] rounded-full bg-accent-fill px-5 py-3 font-display text-xs uppercase tracking-[0.1em] text-foreground focus:not-sr-only"
        >
          Aller au contenu
        </a>
        <MotionProvider>
        <LenisProvider>
          <ScrollProgress />
          <Cursor />
          <Nav logoUrl={logoUrl} events={events.map(e => ({ slug: e.slug, title: e.title, dateLabel: e.dateLabel, location: e.location }))} />
          <main id="contenu" className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
