import { useState } from "react";
import { gallery, type Photo } from "@/assets/images";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Overlay } from "@/components/ui/Overlay";
import { usePrefs } from "@/hooks/usePrefs";

const INITIAL = 8;

/** Portrait photo grid with a "see all" button and a click-to-enlarge lightbox. */
export function PhotoGrid() {
  const { t } = usePrefs();
  const [selected, setSelected] = useState<Photo | null>(null);
  const [all, setAll] = useState(false);

  return (
    <>
      <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
        {gallery.slice(0, all ? undefined : INITIAL).map((photo) => (
          <button
            key={photo.src}
            onClick={() => setSelected(photo)}
            aria-label={`Enlarge photo: ${photo.alt}`}
            className="group relative aspect-[2/3] overflow-hidden shadow-soft"
          >
            <img
              src={photo.small}
              alt={photo.alt}
              width={480}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-sage-deep/0 group-hover:bg-sage-deep/15 transition-colors" />
          </button>
        ))}
      </div>

      <div className="mt-8 sm:mt-10 flex justify-center">
        <button
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className={buttonStyles("outline")}
        >
          {all ? t("gallery.less") : `${t("gallery.all")} (${gallery.length})`}
        </button>
      </div>

      {selected && (
        <Overlay label={selected.alt} onClose={() => setSelected(null)}>
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-h-[90vh] max-w-[95vw] object-contain shadow-soft"
          />
        </Overlay>
      )}
    </>
  );
}
