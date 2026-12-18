import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Bath,
  HeartHandshake,
  MapPin,
  Phone,
  Scale,
  Scissors,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import {
  COMPLEMENTARY_SERVICES,
  GROOMING_SERVICES,
  SITE,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Salon de toilettage canin & félin à Lavaur",
  description:
    "Toilettage chiens de toutes tailles et chats de toutes races à Lavaur depuis 1991 : épilation, coupe ciseaux, tonte, bain antipuces, ongles et préparation expositions. RDV au 05 63 41 30 41.",
  alternates: {
    canonical: "/toilettage",
  },
  openGraph: {
    title: "Salon de toilettage canin & félin — Aux Quatre Pat' Lavaur",
    description:
      "Par Patricia (diplômée depuis 1991), Marina et leur équipe de trois toiletteuses professionnelles. Prise de rendez-vous au 05 63 41 30 41.",
    images: ["/images/magasin-comptoir-caisse.jpg"],
  },
};

const SERVICE_ICONS = [
  Sparkles,
  Scissors,
  Scissors,
  Bath,
  ShieldCheck,
  Award,
] as const;

const PARTNER_ICONS = [Scale, HeartHandshake, Trees] as const;

export default function ToilettagePage() {
  return (
    <>
      {/* Bloc 1 — Intro & Prise de rendez-vous */}
      <section className="border-b border-[#E2DBD0] bg-[#F7F4EE] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                Salon de toilettage · Lavaur (81500)
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold leading-tight tracking-tight text-[#231F1C] sm:text-4xl">
                Toilettage canin &amp; félin avec douceur et savoir-faire depuis
                1991
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5C564E]">
                Nous accueillons les{" "}
                <strong className="font-semibold text-[#231F1C]">
                  chiens de toutes tailles
                </strong>{" "}
                et les{" "}
                <strong className="font-semibold text-[#231F1C]">
                  chats de toutes races
                </strong>
                . Votre compagnon est pris en charge par{" "}
                <strong className="font-semibold text-[#231F1C]">
                  Patricia
                </strong>{" "}
                (toiletteuse diplômée depuis 1991, +30 ans d&apos;expérience),{" "}
                <strong className="font-semibold text-[#231F1C]">Marina</strong>{" "}
                (+8 ans chez Aux Quatre Pat&apos;) et leur équipe de trois
                toiletteuses professionnelles.
              </p>

              <div className="mt-6 rounded-2xl border border-[#B06D3B]/35 bg-[#F5EAD8] p-5">
                <p className="text-sm font-semibold text-[#231F1C]">
                  Tarifs &amp; prise de rendez-vous
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#5C564E]">
                  Chaque prestation dépendant de la race, du poil et de
                  l&apos;entretien souhaité, les tarifs et créneaux sont
                  communiqués directement par téléphone ou en magasin.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3D2B] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#152B1E]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Prendre RDV · {SITE.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2DBD0] bg-[#FBF9F5] px-5 py-2.5 text-sm font-semibold text-[#231F1C] transition-colors hover:bg-[#EFEAE0]"
                  >
                    <MapPin className="h-4 w-4 text-[#8F5227]" aria-hidden="true" />
                    <span>36 Av. du Pont Saint-Roch</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E2DBD0] bg-[#EFEAE0] shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/magasin-comptoir-caisse.jpg"
                    alt="Accueil du salon de toilettage et du magasin Aux Quatre Pat' à Lavaur"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#E2DBD0] bg-[#FBF9F5] px-4 py-3 text-xs text-[#5C564E]">
                  <span className="font-medium text-[#231F1C]">
                    3 toiletteuses professionnelles
                  </span>
                  <span>Chiens &amp; Chats</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Les 6 prestations vérifiées */}
      <section className="bg-[#F7F4EE] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
              Prestations du salon
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
              Six soins adaptés à chaque race et chaque pelage
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROOMING_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index];
              return (
                <article
                  key={service.title}
                  className="card-warm flex flex-col rounded-2xl p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFE9] text-[#1F3D2B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#231F1C]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C564E]">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Services complémentaires & partenaires locaux */}
      <section className="border-t border-[#E2DBD0] bg-[#EFEAE0] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                En magasin &amp; réseau local
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
                Services complémentaires &amp; partenaires du Tarn
              </h2>
            </div>
            <Link
              href="/animalerie"
              className="text-sm font-semibold text-[#1F3D2B] underline-offset-4 hover:underline"
            >
              Découvrir l&apos;animalerie &amp; les croquettes →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COMPLEMENTARY_SERVICES.map((item, idx) => {
              const Icon = PARTNER_ICONS[idx];
              return (
                <article
                  key={item.title}
                  className="card-warm flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EAD8] text-[#8F5227]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#E7EFE9] px-3 py-1 text-xs font-semibold text-[#1F3D2B]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#231F1C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C564E]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
