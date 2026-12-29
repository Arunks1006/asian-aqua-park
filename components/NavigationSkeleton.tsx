"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CatalogPageSkeleton, PageSkeleton, ProductSkeleton } from "./Skeletons";

/** Fast page changes finish before this, so they never flash a skeleton. */
const SHOW_AFTER_MS = 180;
const GIVE_UP_AFTER_MS = 15000;

/** On a slow connection, covers the old page with the next page's skeleton after a link is clicked. */
export function NavigationSkeleton() {
  const pathname = usePathname();
  const [pending, setPending] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    let show: number | undefined;
    let giveUp: number | undefined;
    const stop = () => {
      window.clearTimeout(show);
      window.clearTimeout(giveUp);
      setPending(null);
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      if (link.origin !== window.location.origin || link.pathname === window.location.pathname) return;
      stop();
      const next = { from: window.location.pathname, to: link.pathname };
      show = window.setTimeout(() => {
        if (window.location.pathname === next.from) setPending(next);
      }, SHOW_AFTER_MS);
      giveUp = window.setTimeout(stop, GIVE_UP_AFTER_MS);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", stop);
    window.addEventListener("pagehide", stop);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(giveUp);
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", stop);
      window.removeEventListener("pagehide", stop);
    };
  }, []);

  if (!pending || pending.from !== pathname) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-hidden bg-white">
      {pending.to === "/products" ? (
        <CatalogPageSkeleton />
      ) : pending.to.startsWith("/products/") ? (
        <ProductSkeleton />
      ) : (
        <PageSkeleton />
      )}
    </div>
  );
}
