import { Metadata } from "next";
import ProtectedEmail from "@/components/protected-email";
import { reverse } from "@/lib/reverse";
import { formatPhone } from "@/lib/phone";
import Reveal from "@/components/reveal";
import ContactForm from "@/components/contact-form";
import { getContactPage, getSiteSettings } from "@/sanity/lib/queries";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact et devis",
  description:
    "Réservez votre place pour un rallye touristique, trackday ou sortie automobile en Alsace. Réponse personnalisée. Contactez Take Your Gloves à Strasbourg.",
  alternates: { canonical: "https://take-your-gloves.com/contact" },
  openGraph: {
    title: "Contact & Réservation | Take Your Gloves",
    description: "Demandez votre place pour un rallye, trackday ou expérience automobile sur mesure. Basé à Strasbourg.",
    url: "https://take-your-gloves.com/contact",
  },
  twitter: {
    card: "summary",
    title: "Contact & Réservation | Take Your Gloves",
    description: "Demandez votre place pour un rallye, trackday ou expérience automobile sur mesure. Basé à Strasbourg.",
  },
};

export default async function ContactPage() {
  const [page, settings] = await Promise.all([
    getContactPage(),
    getSiteSettings(),
  ]);

  const email = settings?.email ?? "contact@take-your-gloves.com";
  const phone = settings?.phone ?? "+33 (0)6 00 00 00 00";
  const location = settings?.location ?? "Strasbourg, France";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="pt-28 pb-16 lg:pt-40 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <Reveal>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">
              Contact
            </p>
            <h1 className="text-balance mt-5 font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-4xl xl:text-5xl">
              {page?.heading ?? "Construisons votre prochaine sortie"}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              {page?.description ?? "Que ce soit pour un rallye touristique, une journée trackday, une sortie entre amis ou une expérience sur mesure, parlez-nous de votre projet. Nous vous répondons avec une proposition personnalisée."}
            </p>

            <div className="mt-10 space-y-5 border-t border-line pt-8 text-sm text-muted">
              <div>
                <p className="font-display text-xs uppercase tracking-[0.15em] text-foreground/70">Email</p>
                <p className="mt-1">
                  <ProtectedEmail reversed={reverse(email)} className="inline-block py-2 transition-colors hover:text-foreground" />
                </p>
              </div>
              <div>
                <p className="font-display text-xs uppercase tracking-[0.15em] text-foreground/70">Téléphone</p>
                <p className="mt-1">
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-block py-2 transition-colors hover:text-foreground">{formatPhone(phone)}</a>
                </p>
              </div>
              <div>
                <p className="font-display text-xs uppercase tracking-[0.15em] text-foreground/70">Localisation</p>
                <p className="mt-1">{location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-line bg-surface p-8 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
