import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  MapPin,
  PackageCheck,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { GOOGLE_REVIEWS, OPENING_HOURS, SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Aux Quatre Pat' — Toilettage & Animalerie de 200 m² à Lavaur (81)",
  description:
    "Salon de toilettage chiens & chats depuis 1991, animalerie de 200 m² (+3 000 références, croquettes Royal Canin, Bab'in du Tarn, Ownat) et espace apiculture au 36 Avenue du Pont Saint-Roch à Lavaur.",
  alternates: {
    canonical: "/",
  },
};

const HERO_SIGNALS = [
  {
    icon: Star,
    label: "4,6/5 · 162 avis Google",
    sub: "Note vérifiée",
  },
  {
    icon: Sparkles,
    label: "200 m² · +3 000 réf.",
    sub: "Animalerie centre-ville",
  },
  {
    icon: Award,
    label: "Toilettage depuis 1991",
    sub: "+30 ans de savoir-faire",
  },
  {
    icon: PackageCheck,
    label: "Click & Collect 30 min",
    sub: "Sacs de croquettes",
  },
] as const;

const UNIVERSES = [
  {
    title: "Salon de toilettage",
    subtitle: "Chiens de toutes tailles & chats de toutes races",
    description:
      "Épilation, coupe aux ciseaux, tonte, bain et préparation expositions par Patricia, Marina et leur équipe.",
    href: "/toilettage",
    cta: "Voir le salon",
    image: "/images/magasin-comptoir-caisse.jpg",
    alt: "Comptoir d'accueil en bois et pierre du magasin et salon de toilettage Aux Quatre Pat' à Lavaur",
    tag: "Depuis 1991",
  },
  {
    title: "Animalerie & Croquettes",
    subtitle: "+3 000 références sur 200 m²",
    description:
      "Royal Canin, Bab'in (fabriqué dans le Tarn), Ownat, Snack Bar en vrac, jouets Kong, sellerie Red Dingo et fidélité 10 + 1.",
    href: "/animalerie",
    cta: "Explorer les rayons",
    image: "/images/magasin-rayon-croquettes.jpg",
    alt: "Rayon alimentation et croquettes Royal Canin et Bab'in chez Aux Quatre Pat' à Lavaur",
    tag: "Fidélité 10 + 1",
  },
  {
    title: "Espace Apiculture",
    subtitle: "En partenariat avec Les Ruchers de Mathieu",
    description:
      "Miels du Tarn, propolis, ruches en bois, matériel Icko Apiculture (~300 réf. en stock) et stages d'apiculture.",
    href: "/animalerie#apiculture",
    cta: "Découvrir l'apiculture",
    image: "/images/magasin-rayon-apiculture-ruches.jpg",
    alt: "Rayon apiculture avec ruches en bois et matériel apicole chez Aux Quatre Pat' à Lavaur",
    tag: "Terroir du Tarn",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Bloc 1 — Hero éditorial lumineux */}
      <section className="relative overflow-hidden border-b border-[#E2DBD0] bg-[#F7F4EE]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#E2DBD0] bg-[#FBF9F5] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                <span
                  className="h-2 w-2 rounded-full bg-[#1F3D2B]"
                  aria-hidden="true"
                />
                Concept store · 36 Av. du Pont Saint-Roch, Lavaur
              </p>

              <h1 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-tight text-[#231F1C] sm:text-4xl lg:text-[2.85rem]">
                Toilettage canin &amp; félin, animalerie de 200 m² à Lavaur
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C564E] sm:text-lg">
                Un lieu boisé, chaleureux et verdoyant en centre-ville : trois
                toiletteuses professionnelles, plus de 3 000 références pour
                chiens et chats, et un espace apiculture dédié.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1F3D2B] px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] shadow-sm transition-colors hover:bg-[#152B1E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Appeler le {SITE.phoneDisplay}</span>
                </a>
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B06D3B] bg-[#FBF9F5] px-6 py-3.5 text-sm font-semibold text-[#8F5227] transition-colors hover:bg-[#F5EAD8]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#E2DBD0] bg-[#EFEAE0] shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/magasin-vue-ensemble-1.jpg"
                    alt="Vue d'ensemble du magasin boisé et végétalisé Aux Quatre Pat' de 200 m² à Lavaur"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DBD0] bg-[#FBF9F5] px-4 py-3 text-xs text-[#5C564E] sm:px-5">
                  <span className="font-medium text-[#231F1C]">
                    Aux Quatre Pat&apos; — Centre-ville de Lavaur (81500)
                  </span>
                  <span>Lun–Sam · Fermé le dimanche</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 repères vérifiés */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {HERO_SIGNALS.map((signal) => {
              const Icon = signal.icon;
              return (
                <div
                  key={signal.label}
                  className="card-warm flex items-start gap-3 rounded-2xl p-4"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7EFE9] text-[#1F3D2B]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-[#231F1C]">
                      {signal.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C564E]">{signal.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 2 — Nos 3 univers */}
      <section className="bg-[#F7F4EE] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                200 m² dédiés à vos compagnons
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
                Nos trois univers au magasin
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3D2B] underline-offset-4 hover:underline"
            >
              <span>Voir l&apos;équipe et les horaires</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {UNIVERSES.map((universe) => (
              <Link
                key={universe.title}
                href={universe.href}
                className="group flex flex-col overflow-hidden rounded-3xl bg-[#FBF9F5] shadow-sm ring-1 ring-[#E2DBD0] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
                  <Image
                    src={universe.image}
                    alt={universe.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1F3D2B]/90 px-3 py-1 text-xs font-medium text-[#F7F4EE]">
                    {universe.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8F5227]">
                    {universe.subtitle}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-[#231F1C]">
                    {universe.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C564E]">
                    {universe.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3D2B]">
                    <span>{universe.cta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Avis Google & Repères pratiques */}
      <section className="border-t border-[#E2DBD0] bg-[#EFEAE0] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F5] px-3.5 py-1.5 text-sm font-semibold text-[#231F1C] ring-1 ring-[#E2DBD0]">
                <Star
                  className="h-4 w-4 fill-[#B06D3B] text-[#B06D3B]"
                  aria-hidden="true"
                />
                <span>
                  {SITE.rating.value} / 5 ({SITE.rating.count} avis Google)
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
                Ce qu&apos;en disent nos clients à Lavaur
              </h2>
            </div>
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3D2B] underline-offset-4 hover:underline"
            >
              <span>Consulter la fiche Google</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="card-warm flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div
                    className="flex gap-1 text-[#B06D3B]"
                    aria-label="Avis client Google"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#231F1C]">
                    « {review.text} »
                  </p>
                </div>
                <footer className="mt-5 flex items-center justify-between border-t border-[#E2DBD0] pt-3 text-xs">
                  <cite className="font-semibold not-italic text-[#231F1C]">
                    {review.author}
                  </cite>
                  <span className="text-[#5C564E]">Source : Google</span>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Repères pratiques compacts */}
          <div className="mt-8 grid gap-6 rounded-3xl border border-[#E2DBD0] bg-[#FBF9F5] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                Nous rendre visite
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold text-[#231F1C]">
                {SITE.street}
              </h3>
              <p className="mt-1 text-sm text-[#5C564E]">
                {SITE.postalCode} {SITE.city} — Quartier du Pont Saint-Roch
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F3D2B] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#152B1E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2DBD0] bg-[#F7F4EE] px-5 py-2.5 text-sm font-semibold text-[#231F1C] transition-colors hover:bg-[#EFEAE0]"
                >
                  <MapPin className="h-4 w-4 text-[#8F5227]" aria-hidden="true" />
                  <span>Ouvrir dans Google Maps</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F7F4EE] p-5 ring-1 ring-[#E2DBD0]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1F3D2B]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Horaires d&apos;ouverture</span>
                </div>
                <dl className="mt-3 divide-y divide-[#E2DBD0] text-sm">
                  {OPENING_HOURS.map((slot) => (
                    <div
                      key={slot.days}
                      className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-[#231F1C]">
                        {slot.days}
                      </dt>
                      <dd
                        className={
                          slot.closed
                            ? "font-medium text-[#8F5227]"
                            : "text-[#5C564E]"
                        }
                      >
                        {slot.closed
                          ? slot.morning
                          : `${slot.morning}  /  ${slot.afternoon}`}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
