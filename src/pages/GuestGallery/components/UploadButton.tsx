import type { ChangeEvent } from "react";
import { Upload } from "lucide-react";
import { buttonStyles } from "@/components/ui/buttonStyles";

export function UploadButton({ onFiles }: { onFiles: (files: File[]) => void }) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onFiles(Array.from(e.target.files ?? []));
    e.target.value = ""; // allow re-selecting the same file
  };

  return (
    <label
      className={`${buttonStyles("solid", "md", "gap-3 cursor-pointer py-4 px-7")} focus-within:ring-2 focus-within:ring-gold`}
    >
      <Upload size={16} aria-hidden="true" /> Upload Photos
      <input type="file" accept="image/*" multiple className="sr-only" onChange={handleChange} />
    </label>
  );
}
