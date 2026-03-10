export const demoThemeMap: Record<
  string,
  {
    shell: string;
    panel: string;
    softPanel: string;
    textMuted: string;
    accent: string;
    edge: string;
  }
> = {
  "dark-luxe": {
    shell:
      "bg-[#0b1118] text-[#f6efe6] [background-image:radial-gradient(circle_at_top,rgba(213,169,106,0.14),transparent_24%),radial-gradient(circle_at_82%_16%,rgba(97,196,187,0.1),transparent_20%),linear-gradient(180deg,#0b1118,#091018)]",
    panel: "border-[#dbe7f4]/10 bg-[#111a24]/82",
    softPanel: "bg-[rgba(255,255,255,0.05)]",
    textMuted: "text-[#e8ecef]/68",
    accent: "text-[#d5a96a]",
    edge: "border-[#dbe7f4]/12"
  },
  "soft-clinic": {
    shell:
      "bg-[#eff5f7] text-[#10171e] [background-image:radial-gradient(circle_at_top,rgba(122,181,201,0.18),transparent_24%),radial-gradient(circle_at_80%_16%,rgba(197,220,232,0.26),transparent_22%),linear-gradient(180deg,#eff5f7,#e7eff3)]",
    panel: "border-[#3e7291]/10 bg-[rgba(255,255,255,0.84)]",
    softPanel: "bg-[rgba(255,255,255,0.68)]",
    textMuted: "text-[#10171e]/64",
    accent: "text-[#3e7291]",
    edge: "border-[#3e7291]/12"
  },
  "industrial-clean": {
    shell:
      "bg-[#111821] text-[#eef3f4] [background-image:radial-gradient(circle_at_top,rgba(255,177,67,0.18),transparent_22%),radial-gradient(circle_at_78%_18%,rgba(97,196,187,0.1),transparent_18%),linear-gradient(180deg,#111821,#0d141c)]",
    panel: "border-white/8 bg-[#16222e]/86",
    softPanel: "bg-[rgba(255,255,255,0.05)]",
    textMuted: "text-white/68",
    accent: "text-[#ffb143]",
    edge: "border-white/10"
  },
  "executive-dark": {
    shell:
      "bg-[#11131a] text-[#f1efe9] [background-image:radial-gradient(circle_at_top,rgba(213,169,106,0.16),transparent_22%),radial-gradient(circle_at_84%_18%,rgba(124,150,184,0.12),transparent_20%),linear-gradient(180deg,#11131a,#0c1016)]",
    panel: "border-white/8 bg-[#171c24]/88",
    softPanel: "bg-[rgba(255,255,255,0.05)]",
    textMuted: "text-white/68",
    accent: "text-[#d5a96a]",
    edge: "border-white/10"
  },
  "editorial-light": {
    shell:
      "bg-[#f6f1ea] text-[#161311] [background-image:radial-gradient(circle_at_top,rgba(182,148,119,0.18),transparent_24%),radial-gradient(circle_at_84%_14%,rgba(140,168,197,0.18),transparent_22%),linear-gradient(180deg,#f6f1ea,#f0e8df)]",
    panel: "border-black/8 bg-[rgba(255,255,255,0.8)]",
    softPanel: "bg-[rgba(255,255,255,0.6)]",
    textMuted: "text-black/62",
    accent: "text-[#8a6848]",
    edge: "border-black/10"
  },
  "property-luxe": {
    shell:
      "bg-[#f2ece3] text-[#17120f] [background-image:radial-gradient(circle_at_top,rgba(122,98,77,0.16),transparent_22%),radial-gradient(circle_at_82%_16%,rgba(151,175,163,0.16),transparent_20%),linear-gradient(180deg,#f2ece3,#ebe2d6)]",
    panel: "border-black/8 bg-[rgba(255,255,255,0.8)]",
    softPanel: "bg-[rgba(255,255,255,0.58)]",
    textMuted: "text-black/62",
    accent: "text-[#7a624d]",
    edge: "border-black/10"
  }
};
