"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/contact";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { isActive, nav } from "./nav";

/**
 * Mobile menu (shadcn Sheet = Radix Dialog: focus trap, Esc, scroll lock).
 * Loaded on demand by Header, so its code isn't part of the first download.
 */
export default function MobileMenu({
  open,
  onOpenChange,
  pathname,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-sm gap-0 p-0 overflow-y-auto"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          returnFocusTo.current?.focus();
        }}
      >
        <div className="h-16 px-5 flex items-center border-b border-putz">
          <SheetTitle className="display text-2xl">Menü</SheetTitle>
          <SheetDescription className="sr-only">
            Seiten und Kontaktmöglichkeiten von Zekaj Maler &amp; Gipser
          </SheetDescription>
        </div>
        <nav aria-label="Mobile Navigation" className="px-5 py-6">
          <m.ul
            className="divide-y divide-putz border-y border-putz"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
            }}
          >
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <m.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: 24 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.28, ease: "easeOut" } },
                  }}
                >
                  <SheetClose asChild>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`display flex items-center justify-between py-4 text-4xl ${
                        active ? "text-enzian" : ""
                      }`}
                    >
                      {item.label}
                      {active && <span aria-hidden className="size-3 bg-enzian" />}
                    </Link>
                  </SheetClose>
                </m.li>
              );
            })}
          </m.ul>
          <div className="mt-8 grid gap-3">
            {site.phones.map((p) => (
              <Button key={p.href} asChild size="lg">
                <a href={p.href}>
                  <Phone size={18} aria-hidden />
                  {p.label}
                </a>
              </Button>
            ))}
            <Button asChild variant="outline" size="lg">
              <a href={site.whatsapp}>
                <MessageCircle size={18} aria-hidden />
                WhatsApp schreiben
              </a>
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
