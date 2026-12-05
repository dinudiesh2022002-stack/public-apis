import { CalendarCheck, Phone } from "lucide-react";
import { business } from "@/lib/site";

/** Thumb-reach actions on phones: call and book are always one tap away. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={business.phone.href} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white font-medium text-navy ring-1 ring-navy/15">
          <Phone className="h-4 w-4 text-powder-deep" aria-hidden /> Call
        </a>
        <a href="#appointment" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-peach font-medium text-navy">
          <CalendarCheck className="h-4 w-4" aria-hidden /> Book Visit
        </a>
      </div>
    </div>
  );
}
