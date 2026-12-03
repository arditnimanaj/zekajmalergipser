import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

/** Always-visible call and WhatsApp buttons on phones. */
export function MobileCallBar() {
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-graphit/20 pb-[env(safe-area-inset-bottom)] bg-kalk">
      <a
        href={site.phones[0].href}
        className="flex items-center justify-center gap-2 bg-enzian text-kalk py-3.5 font-semibold"
      >
        <Phone size={18} aria-hidden />
        Anrufen
      </a>
      <a
        href={site.whatsapp}
        className="flex items-center justify-center gap-2 py-3.5 font-semibold"
      >
        <MessageCircle size={18} aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}
