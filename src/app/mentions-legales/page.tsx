import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales complètes (LCEN) d'Aux Quatre Pat' — Patricia Domecq (Leriche), 36 Avenue du Pont Saint-Roch, 81500 Lavaur.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <section className="bg-[#F7F4EE] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3D2B] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l&apos;accueil</span>
        </Link>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#231F1C] sm:text-4xl">
          Mentions légales
        </h1>
        <p className="mt-2 text-sm text-[#5C564E]">
          Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004
          pour la confiance dans l&apos;économie numérique (LCEN).
        </p>

        <div className="mt-8 space-y-6">
          <article className="card-warm rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-[#231F1C]">
              1. Éditeur du site
            </h2>
            <dl className="mt-4 space-y-2 text-sm leading-relaxed text-[#5C564E]">
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Dénomination légale :{" "}
                </dt>
                <dd className="inline">{SITE.legalName}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Forme juridique :{" "}
                </dt>
                <dd className="inline">{SITE.legalStatus}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Enseigne :{" "}
                </dt>
                <dd className="inline">AUX QUATRE PAT&apos;</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Directrice de la publication :{" "}
                </dt>
                <dd className="inline">Patricia Domecq</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Adresse :{" "}
                </dt>
                <dd className="inline">{SITE.addressFull}, France</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  SIREN / SIRET :{" "}
                </dt>
                <dd className="inline">
                  SIREN {SITE.siren} · SIRET {SITE.siret}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  N° TVA intracommunautaire :{" "}
                </dt>
                <dd className="inline">{SITE.tva}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Code NAF / APE :{" "}
                </dt>
                <dd className="inline">{SITE.naf}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  Téléphone :{" "}
                </dt>
                <dd className="inline">
                  <a
                    href={SITE.phoneHref}
                    className="font-medium text-[#1F3D2B] underline-offset-2 hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#231F1C]">
                  E-mail :{" "}
                </dt>
                <dd className="inline">
                  <a
                    href={SITE.emailHref}
                    className="font-medium text-[#1F3D2B] underline-offset-2 hover:underline"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </dl>
          </article>

          <article className="card-warm rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-[#231F1C]">
              2. Hébergement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
              Ce site est hébergé par{" "}
              <strong className="font-semibold text-[#231F1C]">
                Vercel Inc.
              </strong>
              , 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1F3D2B] underline underline-offset-2"
              >
                vercel.com
              </a>
              ).
            </p>
          </article>

          <article className="card-warm rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-[#231F1C]">
              3. Propriété intellectuelle &amp; Données personnelles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
              Les textes, photographies du magasin et logos présentés sur ce
              site sont la propriété d&apos;Aux Quatre Pat&apos; ou de leurs
              marques partenaires respectives. Toute reproduction non autorisée
              est interdite.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
              Ce site vitrine ne dépose aucun cookie publicitaire ni traceur
              commercial. Les échanges initiés volontairement par téléphone ou
              par e-mail ({SITE.email}) sont utilisés exclusivement pour
              répondre à vos demandes de renseignements, rendez-vous de
              toilettage ou commandes Click &amp; Collect. Pour exercer vos
              droits (accès, rectification, suppression) conformément au RGPD,
              écrivez à{" "}
              <a
                href={SITE.emailHref}
                className="font-medium text-[#1F3D2B] underline underline-offset-2"
              >
                {SITE.email}
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
