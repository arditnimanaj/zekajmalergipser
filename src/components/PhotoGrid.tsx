"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Photo } from "@/data/site";

const loadLightbox = () => import("./PhotoLightbox");
const PhotoLightbox = dynamic(loadLightbox, { ssr: false });

/** Masonry-style photo columns; tapping a photo opens it full screen. */
export function PhotoGrid({ photos, label }: { photos: Photo[]; label: string }) {
  const [index, setIndex] = useState(-1);
  const [lightboxMounted, setLightboxMounted] = useState(false);

  // The viewer's code is fetched when the browser is idle, not with the page.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 2000));
    idle(() => void loadLightbox());
  }, []);

  return (
    <>
      <ul className="columns-2 md:columns-3 lg:columns-4 gap-2 md:gap-3">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-2 md:mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => {
                setLightboxMounted(true);
                setIndex(i);
              }}
              className="group block w-full overflow-hidden bg-putz/40"
              aria-label={`Foto ${i + 1} von ${photos.length} vergrößern`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${p.src}-sm.webp`}
                width={p.width}
                height={p.height}
                alt={`${label}: Projektfoto ${i + 1} von Zekaj Maler & Gipser`}
                loading={i < 6 ? "eager" : "lazy"}
                fetchPriority={i < 2 ? "high" : undefined}
                decoding="async"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {lightboxMounted && (
        <PhotoLightbox
          photos={photos}
          label={label}
          index={index}
          onClose={() => setIndex(-1)}
        />
      )}
    </>
  );
}
