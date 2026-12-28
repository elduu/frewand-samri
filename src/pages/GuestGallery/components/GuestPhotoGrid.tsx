import { ImagePlus } from "lucide-react";

export function GuestPhotoGrid({ photos }: { photos: string[] }) {
  if (photos.length === 0) {
    return (
      <div className="mt-10 sm:mt-14 text-center px-4 py-12 sm:py-16 border border-dashed border-gold/40 text-sage-deep/50">
        <ImagePlus className="mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm tracking-[0.2em] uppercase">No memories shared yet</p>
      </div>
    );
  }

  return (
    <ul className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
      {photos.map((src, i) => (
        <li key={src} className="aspect-square overflow-hidden shadow-soft">
          <img
            src={src}
            alt={`Guest upload ${photos.length - i}`}
            className="h-full w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
