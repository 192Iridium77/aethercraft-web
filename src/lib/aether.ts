/** Locked AetherCraft chrome tokens — split crystal, no gold. */
export const aether = {
  void: "#12141c",
  plate: "#0c0e18",
  chrome: "#d0d4de",
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

export type AetherToken = keyof typeof aether;
