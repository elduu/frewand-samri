import type { ReactNode } from "react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

interface PageProps {
  title: string;
  /** Pushes content below the fixed navbar. Disable only for a full-bleed hero. */
  offsetNav?: boolean;
  children: ReactNode;
}

/** Wrapper every page renders: sets the browser tab title and clears the navbar. */
export function Page({ title, offsetNav = true, children }: PageProps) {
  useDocumentTitle(title);
  return <div className={offsetNav ? "pt-16 sm:pt-20" : undefined}>{children}</div>;
}
