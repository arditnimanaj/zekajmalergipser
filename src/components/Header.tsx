"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { site } from "@/data/contact";
import { Button } from "@/components/ui/button";
import { isActive, nav } from "./nav";

const loadMenu = () => import("./MobileMenu");
const MobileMenu = dynamic(loadMenu, { ssr: false });

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Fetch the menu's code while the browser is idle, so the first tap opens
  // it instantly without the code being part of the initial page load.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
    idle(() => void loadMenu());
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-kalk/95 backdrop-blur border-b border-putz">
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Zekaj Maler & Gipser – zur Startseite"
            width={1500}
            height={428}
            priority
            className="h-9 md:h-11 w-auto"
          />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8 text-[0.95rem] font-medium">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block py-2 transition-colors ${
                      active ? "text-graphit" : "text-stein hover:text-graphit"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <m.span
                        layoutId="nav-underline"
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-enzian"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Number in full on wide phones and desktops; on tablets (md) the
              nav needs the room, so just the icon. */}
          <Button asChild size="sm" className="hidden sm:inline-flex md:hidden lg:inline-flex">
            <a href={site.phones[0].href}>
              <Phone size={17} aria-hidden />
              {site.phones[0].label}
            </a>
          </Button>
          <Button asChild size="icon" className="hidden md:inline-flex lg:hidden">
            <a href={site.phones[0].href} aria-label={`Anrufen: ${site.phones[0].label}`}>
              <Phone size={18} aria-hidden />
            </a>
          </Button>

          <Button
            ref={burgerRef}
            variant="ghost"
            size="icon"
            className="md:hidden -mr-2"
            aria-label="Menü öffnen"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              setMenuMounted(true);
              setOpen(true);
            }}
          >
            <Menu size={26} />
          </Button>
          {menuMounted && (
            <MobileMenu
              open={open}
              onOpenChange={setOpen}
              pathname={pathname}
              returnFocusTo={burgerRef}
            />
          )}
        </div>
      </div>
    </header>
  );
}
