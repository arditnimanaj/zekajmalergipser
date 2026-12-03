"use client";

import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import type { Photo } from "@/data/site";

/** Full-screen photo viewer. Loaded on demand by PhotoGrid. */
export default function PhotoLightbox({
  photos,
  label,
  index,
  onClose,
}: {
  photos: Photo[];
  label: string;
  index: number;
  onClose: () => void;
}) {
  return (
    <Lightbox
      open={index >= 0}
      index={Math.max(index, 0)}
      close={onClose}
      plugins={[Thumbnails]}
      slides={photos.map((p, i) => ({
        src: `${p.src}-lg.webp`,
        width: p.width,
        height: p.height,
        alt: `${label}: Projektfoto ${i + 1} von Zekaj Maler & Gipser`,
        srcSet: [
          { src: `${p.src}-sm.webp`, width: 720, height: Math.round((p.height / p.width) * 720) },
          { src: `${p.src}-lg.webp`, width: p.width, height: p.height },
        ],
      }))}
      thumbnails={{ border: 0, imageFit: "cover" }}
      labels={{ Previous: "Vorheriges Foto", Next: "Nächstes Foto", Close: "Schließen" }}
    />
  );
}
