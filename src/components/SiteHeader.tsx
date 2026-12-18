"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { SITE } from "@/lib/site-data";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/toilettage", label: "Toilettage" },
  { href: "/animalerie", label: "Animalerie" },
  { href: "/contact", label: "Contact & Équipe" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DBD0] bg-[#F7F4EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE] rounded-xl"
          aria-label="Aux Quatre Pat' - Retour à l'accueil"
        >
          <span className="inline-flex items-center rounded-xl bg-[#2E4604] px-2.5 py-1.5 shadow-sm ring-1 ring-[#1F3D2B]/15 transition-transform duration-200 group-hover:scale-[1.01]">
            <Image
              src="/images/logo-aux-quatre-pat-header.png"
              alt="Logo Aux Quatre Pat' Toilettage & Animalerie Concept Store à Lavaur"
              width={168}
              height={48}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#E7EFE9] text-[#1F3D2B]"
                    : "text-[#5C564E] hover:bg-[#EFEAE0] hover:text-[#231F1C]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DBD0] bg-[#FBF9F5] text-[#1F3D2B] transition-colors hover:border-[#1F3D2B]/40 hover:bg-[#EFEAE0]"
            aria-label="Itinéraire Google Maps vers Aux Quatre Pat' à Lavaur"
            title="Itinéraire Google Maps"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#1F3D2B] px-4 py-2.5 text-sm font-medium text-[#F7F4EE] shadow-sm transition-colors hover:bg-[#152B1E]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{SITE.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2DBD0] bg-[#FBF9F5] text-[#231F1C] transition-colors hover:bg-[#EFEAE0] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E2DBD0] bg-[#FBF9F5] px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#E7EFE9] text-[#1F3D2B]"
                      : "text-[#231F1C] hover:bg-[#EFEAE0]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#E2DBD0] pt-4 text-sm text-[#5C564E]">
            <p className="font-medium text-[#231F1C]">{SITE.addressFull}</p>
            <p>Lun–Ven : 9h–12h · 14h–18h30 · Sam : 9h–12h30 · 14h30–17h30</p>
          </div>
        </div>
      )}
    </header>
  );
}
