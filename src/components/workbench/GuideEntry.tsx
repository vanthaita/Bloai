"use client";

import { useEffect } from "react";

let counted = false;
export function GuideEntry({slug}: {slug:string}) {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (counted || !nav || nav.type !== "navigate") return;
    const entryPath = new URL(nav.name).pathname.replace(/\/$/, "");
    if (entryPath !== "/cam-nang/" + slug) return;
    if (document.referrer && new URL(document.referrer).hostname.replace(/^www\./, "") === location.hostname.replace(/^www\./, "")) return;
    counted = true;
    void fetch("/api/guide-entry?slug=" + encodeURIComponent(slug), {
      method:"POST", keepalive:true, credentials:"omit"
    }).catch(() => {});
  }, [slug]);
  return null;
}
