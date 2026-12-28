import type { ReactNode } from "react";

/** One menu destination on the home page. `id` matches its path in `routes/paths.ts`. */
export function PageSection({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} data-page-section>
      {children}
    </div>
  );
}
