import type { Metadata } from "next";
import Image from "next/image";
import {
  Check,
  Clock,
  Gift,
  Mail,
  Phone,
  Sparkles,
  Tag,
} from "lucide-react";
import { KIBBLE_BRANDS, SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Animalerie 200 m², Croquettes & Apiculture à Lavaur",
  description:
    "Plus de 3 000 références chien, chat & apiculture à Lavaur : Royal Canin, Bab'in fabriqué dans le Tarn, Ownat, Équilibre & Instinct, fidélité 10+1, Snack Bar, Click & Collect 30 min et Les Ruchers de Mathieu.",
  alternates: {
    canonical: "/animalerie",
  },
  openGraph: {
    title: "Animalerie 200 m², Croquettes & Apiculture — Aux Quatre Pat' Lavaur",
    description:
      "Chien, Chat, Croquettes (+130 recettes, fidélité 10+1, Click & Collect 30 min) et Espace Apiculture avec Les Ruchers de Mathieu.",
    images: ["/images/magasin-rayon-croquettes.jpg"],
  },
};

const DOG_HIGHLIGHTS = [
  "Alimentation : +100 références de croquettes, humides et friandises",
  "Snack Bar : friandises en vrac en libre choix",
  "Coussinerie : paniers, coussins et sacs de transport",
  "Jouets : +50 références dont Kong, peluches et cordes",
  "Sellerie tissu & cuir (Red Dingo) et médailles gravées sur-mesure garanties à vie",
  "Hygiène & soins : shampoings, antiparasitaires et gamme Biovetol BIO",
] as const;

const CAT_HIGHLIGHTS = [
  "Alimentation : +100 références (Royal Canin, Bab'in, Ownat, Équilibre & Instinct)",
  "Arbres à chat, coussins confortables et jouets d'éveil",
  "Herbe à chat fraîche disponible en magasin",
  "Sellerie, colliers, produits d'hygiène et médailles sur-mesure garanties à vie",
] as const;

const APICULTURE_HIGHLIGHTS = [
  "~300 références en stock sur place et +4 000 sur commande",
  "Miels tarnais (fleurs du Tarn, tournesol, châtaignier, printemps), propolis, bonbons, bougies & savons",
  "Ruches en bois, cadres, cire, matériel de miellerie, extracteurs et nourrissement (Icko Apiculture)",
  "Stages d'apiculture animés par Mathieu Domecq (Les Ruchers de Mathieu)",
] as const;

const STORE_GALLERY = [
  {
    src: "/images/magasin-vue-ensemble-2.jpg",
    alt: "Allée centrale de l'animalerie Aux Quatre Pat' avec rayons Royal Canin, Bab'in et Ownat",
    caption: "Espace alimentation chien & chat",
  },
  {
    src: "/images/magasin-comptoir-caisse.jpg",
    alt: "Comptoir d'accueil en pierre et bois avec produits d'hygiène Biovetol et friandises",
    caption: "Accueil, conseils & hygiène BIO",
  },
  {
    src: "/images/magasin-rayon-gamelles.jpg",
    alt: "Rayon gamelles et accessoires de repas en bois et céramique chez Aux Quatre Pat'",
    caption: "Gamelles & accessoires du quotidien",
  },
  {
    src: "/images/magasin-rayon-croquettes.jpg",
    alt: "Rayons de croquettes Royal Canin et Bab'in sur parquet chaleureux à Lavaur",
    caption: "+130 recettes de croquettes en stock",
  },
] as const;

export default function AnimaleriePage() {
  return (
    <>
      {/* Bloc 1 — Les 3 univers sur 200 m² (+3 000 références) */}
      <section className="border-b border-[#E2DBD0] bg-[#F7F4EE] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
              200 m² · +3 000 références sélectionnées
            </p>
            <h1 className="mt-2.5 text-3xl font-semibold leading-tight tracking-tight text-[#231F1C] sm:text-4xl">
              Animalerie chien, chat &amp; espace apiculture à Lavaur
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-[#5C564E]">
              Une sélection exigeante d&apos;alimentation, d&apos;accessoires
              durables et de matériel apicole, accompagnée de conseils
              personnalisés en magasin.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {/* Univers Chien */}
            <article className="card-warm overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="inline-flex rounded-full bg-[#E7EFE9] px-3 py-1 text-xs font-semibold text-[#1F3D2B]">
                    Univers Chien
                  </span>
                  <h2 className="mt-3 text-2xl font-semibold text-[#231F1C]">
                    Snack Bar, sellerie, jouets &amp; hygiène BIO
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5C564E]">
                    {DOG_HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1F3D2B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:col-span-6">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#EFEAE0]">
                    <Image
                      src="/images/magasin-snack-bar.jpg"
                      alt="Snack Bar de friandises en vrac pour chiens chez Aux Quatre Pat' à Lavaur"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#EFEAE0]">
                    <Image
                      src="/images/magasin-rayon-sellerie-reddingo.jpg"
                      alt="Rayon sellerie Red Dingo, colliers, laisses et harnais chez Aux Quatre Pat'"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* Univers Chat */}
            <article className="card-warm overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="order-2 grid grid-cols-2 gap-3 lg:order-1 lg:col-span-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFEAE0] sm:aspect-[4/4]">
                    <Image
                      src="/images/magasin-arbres-a-chat-paniers.jpg"
                      alt="Espace coussinerie, paniers, sacs de transport et accessoires confort chez Aux Quatre Pat'"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFEAE0] sm:aspect-[4/4]">
                    <Image
                      src="/images/magasin-herbe-a-chat.jpg"
                      alt="Herbe à chat fraîche en pot disponible à l'animalerie Aux Quatre Pat' Lavaur"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-6">
                  <span className="inline-flex rounded-full bg-[#E7EFE9] px-3 py-1 text-xs font-semibold text-[#1F3D2B]">
                    Univers Chat
                  </span>
                  <h2 className="mt-3 text-2xl font-semibold text-[#231F1C]">
                    Alimentation, arbres à chat &amp; herbe à chat fraîche
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5C564E]">
                    {CAT_HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1F3D2B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Univers Apiculture */}
            <article
              id="apiculture"
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#B06D3B]/35 bg-[#F5EAD8]/60 p-6 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex rounded-full bg-[#B06D3B] px-3 py-1 text-xs font-semibold text-[#FBF9F5]">
                      Univers Apiculture
                    </span>
                    <span className="text-xs font-medium text-[#8F5227]">
                      Partenariat Les Ruchers de Mathieu
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold text-[#231F1C]">
                    Miels du Tarn, matériel apicole &amp; stages
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#231F1C]/85">
                    {APICULTURE_HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5227]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center rounded-2xl border border-[#E2DBD0] bg-white px-4 py-2">
                      <Image
                        src="/images/logo-les-ruchers-de-mathieu.png"
                        alt="Logo Les Ruchers de Mathieu, partenaire apiculture d'Aux Quatre Pat' à Lavaur"
                        width={130}
                        height={60}
                        className="h-11 w-auto object-contain"
                      />
                    </div>
                    <p className="text-xs leading-relaxed text-[#5C564E]">
                      Espace dédié au même 36 Avenue du Pont Saint-Roch.
                      <br />
                      Renseignements &amp; commandes :{" "}
                      <a
                        href={SITE.phoneHref}
                        className="font-semibold text-[#1F3D2B] underline-offset-2 hover:underline"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/4] overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#EFEAE0] shadow-sm">
                    <Image
                      src="/images/magasin-rayon-apiculture-ruches.jpg"
                      alt="Ruches en bois et matériel d'apiculture en vente chez Aux Quatre Pat' à Lavaur"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Nos Croquettes, Fidélité & Click & Collect */}
      <section className="bg-[#EFEAE0] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
              +130 recettes de croquettes en stock
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
              Nos marques de croquettes, fidélité &amp; Click &amp; Collect
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KIBBLE_BRANDS.map((brand) => (
              <article
                key={brand.name}
                className="card-warm flex flex-col rounded-2xl p-5"
              >
                <div className="flex h-20 items-center justify-center rounded-xl border border-[#E2DBD0]/80 bg-white p-3">
                  <Image
                    src={brand.logo}
                    alt={`Logo de la marque ${brand.name} vendue chez Aux Quatre Pat' Lavaur`}
                    width={180}
                    height={70}
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#8F5227]">
                  {brand.origin}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#231F1C]">
                  {brand.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C564E]">
                  {brand.details}
                </p>
                <p className="mt-4 border-t border-[#E2DBD0] pt-3 text-xs font-semibold text-[#1F3D2B]">
                  {brand.priceNote}
                </p>
              </article>
            ))}
          </div>

          {/* Bandeau avantages permanents */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-[#1F3D2B] p-6 text-[#F7F4EE]">
              <Gift className="h-5 w-5 text-[#D8B88C]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">
                Carte fidélité 10 + 1 sac gratuit
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E2DBD0]">
                Valable sur vos sacs Royal Canin, Ownat et Bab&apos;in achetés
                au magasin.
              </p>
            </div>

            <div className="card-warm rounded-2xl p-6">
              <Tag className="h-5 w-5 text-[#B06D3B]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-[#231F1C]">
                Promos mensuelles jusqu&apos;à -10 €
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
                Chaque mois en magasin sur une sélection Royal Canin chien &amp;
                chat.
              </p>
            </div>

            <div className="card-warm rounded-2xl p-6">
              <Clock className="h-5 w-5 text-[#1F3D2B]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-[#231F1C]">
                Click &amp; Collect sous 30 min
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C564E]">
                Commandez votre sac par téléphone ou par e-mail et retirez-le
                rapidement au comptoir.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1F3D2B] px-3.5 py-1.5 text-xs font-semibold text-[#F7F4EE] hover:bg-[#152B1E]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
                <a
                  href={SITE.emailHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DBD0] bg-[#F7F4EE] px-3.5 py-1.5 text-xs font-semibold text-[#231F1C] hover:bg-[#EFEAE0]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8F5227]" aria-hidden="true" />
                  <span>Par e-mail</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 3 — En magasin (Galerie sobre) */}
      <section className="border-t border-[#E2DBD0] bg-[#F7F4EE] py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F5227]">
                Visite en images
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#231F1C] sm:text-3xl">
                Dans les rayons du magasin
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C564E]">
              <Sparkles className="h-3.5 w-3.5 text-[#8F5227]" aria-hidden="true" />
              <span>Photos réelles · 36 Avenue du Pont Saint-Roch</span>
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-[#E2DBD0] bg-[#FBF9F5]"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFEAE0]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-[#5C564E]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
