import type { Metadata } from "next";
import Image from "next/image";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Scissors,
} from "lucide-react";
import { OPENING_HOURS, SITE, TEAM_MEMBERS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact, Horaires & Équipe à Lavaur",
  description:
    "Aux Quatre Pat' au 36 Avenue du Pont Saint-Roch, 81500 Lavaur. Tél : 05 63 41 30 41, e-mail : auxquatrepat@gmail.com. Horaires, accès Google Maps, RDV toilettage, Click & Collect 30 min et équipe.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact, Horaires & Équipe — Aux Quatre Pat' Lavaur",
    description:
      "36 Avenue du Pont Saint-Roch, 81500 Lavaur · 05 63 41 30 41 · Ouvert du lundi au samedi.",
    images: ["/images/equipe-mathieu-et-pinup.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Bloc 1 — Coordonnées, Horaires & Accès */}
      <section className="border-b border-[#E2DBD0] bg-[#F7F4EE] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
              Centre-ville de Lavaur · Tarn (81)
            </p>
            <h1 className="mt-2.5 text-3xl font-semibold leading-tight tracking-tight text-[#231F1C] sm:text-4xl">
              Contact, horaires &amp; accès au magasin
            </h1>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Coordonnées & Horaires */}
            <div className="space-y-6 lg:col-span-6">
              <div className="card-warm rounded-3xl p-6 sm:p-7">
                <h2 className="text-xl font-semibold text-[#231F1C]">
                  Coordonnées directes
                </h2>

                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7EFE9] text-[#1F3D2B]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#231F1C]">Adresse</p>
                      <p className="text-[#5C564E]">{SITE.addressFull}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7EFE9] text-[#1F3D2B]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#231F1C]">Téléphone</p>
                      <a
                        href={SITE.phoneHref}
                        className="font-semibold text-[#1F3D2B] underline-offset-4 hover:underline"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7EFE9] text-[#1F3D2B]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#231F1C]">E-mail</p>
                      <a
                        href={SITE.emailHref}
                        className="font-medium text-[#1F3D2B] underline-offset-4 hover:underline"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3D2B] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#152B1E]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Appeler</span>
                  </a>
                  <a
                    href={SITE.emailHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2DBD0] bg-[#F7F4EE] px-5 py-2.5 text-sm font-semibold text-[#231F1C] transition-colors hover:bg-[#EFEAE0]"
                  >
                    <Mail className="h-4 w-4 text-[#8F5227]" aria-hidden="true" />
                    <span>Écrire un e-mail</span>
                  </a>
                </div>
              </div>

              <div className="card-warm rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="h-5 w-5 text-[#8F5227]"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-semibold text-[#231F1C]">
                    Horaires d&apos;ouverture
                  </h2>
                </div>

                <dl className="mt-4 divide-y divide-[#E2DBD0] text-sm">
                  {OPENING_HOURS.map((slot) => (
                    <div
                      key={slot.days}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-[#231F1C]">
                        {slot.days}
                      </dt>
                      <dd
                        className={
                          slot.closed
                            ? "font-semibold text-[#8F5227]"
                            : "text-[#5C564E]"
                        }
                      >
                        {slot.closed
                          ? slot.morning
                          : `${slot.morning}  ·  ${slot.afternoon}`}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Google Maps */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E2DBD0] bg-[#FBF9F5] lg:col-span-6">
              <div className="relative min-h-[320px] flex-1 bg-[#EFEAE0]">
                <iframe
                  title="Localisation Google Maps d'Aux Quatre Pat' au 36 Avenue du Pont Saint-Roch à Lavaur"
                  src={SITE.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E2DBD0] bg-[#FBF9F5] p-5 sm:flex-row sm:items-center">
                <div className="text-sm">
                  <p className="font-semibold text-[#231F1C]">{SITE.name}</p>
                  <p className="text-[#5C564E]">{SITE.addressFull}</p>
                </div>
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B06D3B] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#8F5227]"
                >
                  <span>Ouvrir dans Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Prise de RDV Toilettage & Click & Collect 30 min */}
      <section className="bg-[#EFEAE0] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="card-warm flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E7EFE9] text-[#1F3D2B]">
                  <Scissors className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl font-semibold text-[#231F1C]">
                  Réserver un toilettage
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E]">
                  Pour prendre rendez-vous ou connaître le tarif adapté à la
                  race et au pelage de votre chien ou de votre chat, appelez
                  directement le salon ou passez au magasin.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F3D2B] px-6 py-3 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#152B1E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Appeler le {SITE.phoneDisplay}</span>
                </a>
              </div>
            </article>

            <article className="card-warm flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5EAD8] text-[#8F5227]">
                  <PackageCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl font-semibold text-[#231F1C]">
                  Click &amp; Collect 30 min
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E]">
                  Réservez votre sac de croquettes (Royal Canin, Bab&apos;in,
                  Ownat ou Équilibre &amp; Instinct) par téléphone ou par e-mail
                  et venez le retirer prêt au comptoir sous 30 minutes.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B06D3B] px-5 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#8F5227]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Commander par téléphone</span>
                </a>
                <a
                  href={`${SITE.emailHref}?subject=Commande%20Click%20%26%20Collect%20-%20Aux%20Quatre%20Pat%27`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2DBD0] bg-[#F7F4EE] px-5 py-3 text-sm font-semibold text-[#231F1C] transition-colors hover:bg-[#EFEAE0]"
                >
                  <Mail className="h-4 w-4 text-[#8F5227]" aria-hidden="true" />
                  <span>Commander par e-mail</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Qui vous accueille au magasin */}
      <section className="border-t border-[#E2DBD0] bg-[#F7F4EE] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E2DBD0] bg-[#EFEAE0] shadow-sm">
                <div className="relative aspect-[1200/1143] w-full">
                  <Image
                    src="/images/equipe-mathieu-et-pinup.jpg"
                    alt="Mathieu Domecq et Pinup, la chihuahua mascotte d'Aux Quatre Pat', devant le Snack Bar du magasin à Lavaur"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="border-t border-[#E2DBD0] bg-[#FBF9F5] px-4 py-3 text-xs font-medium text-[#5C564E]">
                  Mathieu &amp; Pinup devant le Snack Bar du magasin
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                Une entreprise familiale à Lavaur
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
                Qui vous accueille au magasin
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.name}
                    className="card-warm rounded-2xl p-5"
                  >
                    <h3 className="text-lg font-semibold text-[#231F1C]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#8F5227]">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E]">
                      {member.bio}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
