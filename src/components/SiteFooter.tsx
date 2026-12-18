import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { OPENING_HOURS, SITE } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#152B1E] bg-[#1F3D2B] text-[#F7F4EE]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-[#2E4604] px-3 py-2 ring-1 ring-white/10"
            >
              <Image
                src="/images/logo-aux-quatre-pat-header.png"
                alt="Logo Aux Quatre Pat' Toilettage & Animalerie"
                width={175}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E2DBD0]">
              Toilettage canin &amp; félin depuis 1991, animalerie de 200 m²
              (+3 000 références) et espace apiculture au centre-ville de
              Lavaur.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#B06D3B] px-4 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#8F5227]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/25 px-4 py-2 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-white/10"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-semibold tracking-tight text-[#F7F4EE]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2DBD0]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/toilettage"
                  className="transition-colors hover:text-white"
                >
                  Salon de toilettage
                </Link>
              </li>
              <li>
                <Link
                  href="/animalerie"
                  className="transition-colors hover:text-white"
                >
                  Animalerie &amp; Croquettes
                </Link>
              </li>
              <li>
                <Link
                  href="/animalerie#apiculture"
                  className="transition-colors hover:text-white"
                >
                  Espace Apiculture
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact &amp; Équipe
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-white"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-base font-semibold tracking-tight text-[#F7F4EE]">
              Horaires &amp; Coordonnées
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#E2DBD0]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B88C]"
                  aria-hidden="true"
                />
                <span>{SITE.addressFull}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B88C]"
                  aria-hidden="true"
                />
                <a
                  href={SITE.emailHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B88C]"
                  aria-hidden="true"
                />
                <ul className="space-y-1">
                  {OPENING_HOURS.map((slot) => (
                    <li key={slot.days}>
                      <span className="font-medium text-[#F7F4EE]">
                        {slot.days} :
                      </span>{" "}
                      {slot.closed
                        ? slot.morning
                        : `${slot.morning} · ${slot.afternoon}`}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#E2DBD0]/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.fullName} — Lavaur ({SITE.postalCode})
          </p>
          <p>
            SIREN {SITE.siren} ·{" "}
            <Link
              href="/mentions-legales"
              className="underline underline-offset-4 hover:text-white"
            >
              Mentions légales
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
