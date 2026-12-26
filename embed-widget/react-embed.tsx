import { useEffect } from "react";

export function AffiliateEarningsComparatorEmbed({
  niche = "saas",
  traffic = 25000,
  theme = "light",
  limit = 6,
  compact = false,
}: {
  niche?: "saas" | "ai-tools" | "hosting" | "finance" | "all";
  traffic?: number;
  theme?: "light" | "dark";
  limit?: number;
  compact?: boolean;
}) {
  useEffect(() => {
    const id = "bap-widget-loader";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.async = true;
      s.src = "https://bestaffiliateprograms.cc/embed/widget.js";
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div
      data-bap-widget="commission-comparator"
      data-niche={niche}
      data-traffic={String(traffic)}
      data-theme={theme}
      data-limit={String(limit)}
      data-compact={compact ? "1" : "0"}
    />
  );
}
