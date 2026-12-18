import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E2DBD0] bg-[#FBF9F5]/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(35,31,28,0.08)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F3D2B] px-4 py-3 text-sm font-semibold text-[#F7F4EE] transition-colors active:bg-[#152B1E]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={SITE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B06D3B] bg-[#F5EAD8] px-4 py-3 text-sm font-semibold text-[#8F5227] transition-colors active:bg-[#EFEAE0]"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
