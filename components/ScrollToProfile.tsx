"use client";

import { useEffect } from "react";

let previousMarker: string | null = null;

export function ScrollToProfile({ marker }: { marker: string }) {
  useEffect(() => {
    if (previousMarker === null || previousMarker === marker || marker.startsWith("resume")) {
      previousMarker = marker;
      return;
    }
    previousMarker = marker;
    document.getElementById("profile-sections")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [marker]);

  return null;
}
