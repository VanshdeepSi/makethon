"use client";

import { useEffect } from "react";

// Devfolio guide, "Usage with React": load the SDK on every page that shows the button.
// https://guide.devfolio.co/docs/guide/apply-with-devfolio-integration
export function DevfolioButton({
  slug,
  theme = "light",
}: {
  slug: string;
  theme?: "light" | "dark" | "dark-inverted";
}) {
  useEffect(() => {
    if (!slug) return;
    const script = document.createElement("script");
    script.src = "https://apply.devfolio.co/v2/sdk.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [slug]);

  if (!slug) return null;

  return (
    <div
      className="apply-button"
      data-hackathon-slug={slug}
      data-button-theme={theme}
      style={{ height: "44px", width: "312px" }}
    />
  );
}
