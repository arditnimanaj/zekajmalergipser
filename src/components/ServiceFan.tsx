"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import type { Service } from "@/data/site";

/** What the fan needs per service: no photo lists, just the cover and a count. */
export type FanItem = Pick<Service, "slug" | "name" | "title" | "short" | "chip" | "ink" | "cover"> & {
  count: number;
};

const GAP = 6; // px between strips (gap-1.5)
const OPEN_GROW = 6; // an open strip is 6x as wide as a closed one
const spring = { type: "spring", stiffness: 210, damping: 30, mass: 0.9 } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * The six services as a painter's colour fan: one tall strip per service.
 * Desktop: strips side by side, the active one widens to reveal a photo.
 * Mobile: an accordion of colour chips.
 */
export function ServiceFan({ services }: { services: FanItem[] }) {
  return (
    <>
      <FanDesktop services={services} />
      <FanMobile services={services} />
    </>
  );
}

function FanDesktop({ services }: { services: FanItem[] }) {
  const [active, setActive] = useState(0);
  const [panelWidth, setPanelWidth] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();

  // The open strip's final width. Photo and text are laid out at this width
  // once, so while a strip grows it only reveals them: no per-frame resizing
  // of large images or re-wrapping of text, which is what made it lag.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const free = row.clientWidth - GAP * (services.length - 1);
      setPanelWidth(Math.ceil((free * OPEN_GROW) / (OPEN_GROW + services.length - 1)));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => ro.disconnect();
  }, [services.length]);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // Decode all cover photos up front (they sit invisible in closed strips),
  // so the first time a strip opens the photo is ready to paint.
  useEffect(() => {
    imgRefs.current.forEach((img) => img?.decode().catch(() => {}));
  }, []);

  // Hover intent: sweeping the pointer across strips shouldn't open each one.
  const hoverOpen = (i: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActive(i), 110);
  };
  const cancelHover = () => clearTimeout(hoverTimer.current);
  const openNow = (i: number) => {
    clearTimeout(hoverTimer.current);
    setActive(i);
  };

  return (
    <div
      ref={rowRef}
      className="hidden md:flex h-[34rem]"
      style={{ gap: GAP }}
      onMouseLeave={cancelHover}
    >
      {services.map((s, i) => {
        const open = i === active;
        return (
          <m.div
            key={s.slug}
            initial={false}
            animate={{ flexGrow: open ? OPEN_GROW : 1 }}
            transition={spring}
            style={{ flexBasis: 0, backgroundColor: s.chip, color: s.ink }}
            className="relative min-w-0 overflow-hidden"
            onMouseEnter={() => hoverOpen(i)}
          >
            <h3>
              <button
                type="button"
                id={`${id}-tab-${i}`}
                aria-expanded={open}
                aria-controls={`${id}-panel-${i}`}
                onClick={() => openNow(i)}
                onFocus={() => openNow(i)}
                className={`absolute inset-0 z-10 flex flex-col-reverse items-center pb-6 ${
                  open ? "pointer-events-none" : "cursor-pointer"
                }`}
              >
                <m.span
                  initial={false}
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: open ? 0.15 : 0.3, delay: open ? 0 : 0.2 }}
                  className="display text-3xl whitespace-nowrap [writing-mode:vertical-rl] rotate-180"
                >
                  {s.name}
                </m.span>
              </button>
            </h3>

            {/* Always mounted so the photo is decoded before it opens, but
                invisible while closed: a closed strip is solid colour. */}
            <m.div
              id={`${id}-panel-${i}`}
              role="region"
              aria-labelledby={`${id}-tab-${i}`}
              inert={!open}
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={
                open
                  ? { duration: 0.4, ease: "easeOut", delay: 0.08 }
                  : { duration: 0.18, ease: "easeIn" }
              }
              className="absolute inset-y-0 left-0 flex flex-col"
              style={{ width: panelWidth ?? "100%" }}
            >
              <div className="relative flex-1 min-h-0 m-1.5 overflow-hidden">
                <m.img
                  ref={(el) => {
                    imgRefs.current[i] = el;
                  }}
                  src={`${s.cover.src}-lg.webp`}
                  srcSet={`${s.cover.src}-sm.webp 720w, ${s.cover.src}-lg.webp ${s.cover.width}w`}
                  sizes="50vw"
                  alt={`${s.name} in Neckartenzlingen: Projektbeispiel von Zekaj Maler & Gipser`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  initial={false}
                  animate={{ scale: open ? 1 : 1.06 }}
                  transition={{ duration: 0.9, ease: easeOut }}
                />
              </div>
              <m.div
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: open ? 0.18 : 0 }}
                className="px-6 lg:px-7 pt-5 pb-6 lg:pb-7 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
              >
                <div className="max-w-md">
                  <p className="display text-4xl lg:text-5xl">{s.title}</p>
                  <p className="mt-2 opacity-90">{s.short}</p>
                </div>
                <Link
                  href={`/leistungen/${s.slug}/`}
                  className="shrink-0 self-start lg:self-auto border-2 border-current px-4 py-2.5 font-semibold hover:bg-black/10 transition-colors"
                >
                  {s.count} Projektfotos ansehen
                </Link>
              </m.div>
            </m.div>
          </m.div>
        );
      })}
    </div>
  );
}

function FanMobile({ services }: { services: FanItem[] }) {
  const [active, setActive] = useState<number | null>(0);
  const id = useId();

  return (
    <div className="md:hidden flex flex-col gap-1.5">
      {services.map((s, i) => {
        const open = i === active;
        return (
          <div key={s.slug} style={{ backgroundColor: s.chip, color: s.ink }}>
            <h3>
              <button
                type="button"
                id={`${id}-m-${i}`}
                aria-expanded={open}
                aria-controls={`${id}-mp-${i}`}
                onClick={() => setActive(open ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="display text-2xl">{s.name}</span>
                <m.span
                  aria-hidden
                  initial={false}
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-3xl leading-none font-light"
                >
                  +
                </m.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  key="panel"
                  id={`${id}-mp-${i}`}
                  role="region"
                  aria-labelledby={`${id}-m-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: easeOut }}
                  className="overflow-hidden"
                >
                  <div className="relative h-56 mx-1.5 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${s.cover.src}-sm.webp`}
                      alt={`${s.name} in Neckartenzlingen: Projektbeispiel von Zekaj Maler & Gipser`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="px-5 pt-4 pb-6 flex flex-col gap-4">
                    <p className="opacity-90">{s.short}</p>
                    <Link
                      href={`/leistungen/${s.slug}/`}
                      className="self-start border-2 border-current px-4 py-2.5 font-semibold"
                    >
                      {s.count} Projektfotos ansehen
                    </Link>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
