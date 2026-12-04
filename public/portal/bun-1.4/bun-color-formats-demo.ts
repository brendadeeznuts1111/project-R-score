// Demo: emit theme colors in multiple formats via Bun.color
import themeDoc from "../theme-dark.xml";
const colors = Array.isArray((themeDoc as any).theme.color) ? (themeDoc as any).theme.color : [(themeDoc as any).theme.color];
for (const c of colors.slice(0, 6)) {
  const v = c["@value"];
  if (typeof v !== "string" || v.startsWith("var(") || v.startsWith("radial")) continue;
  console.log(`${c["@name"]}: hex=${Bun.color(v,"hex")} hsl=${Bun.color(v,"hsl")} css=${Bun.color(v,"css")} rgb=${JSON.stringify(Bun.color(v,"{rgb}"))} rgba=${JSON.stringify(Bun.color(v,"{rgba}"))} num=${Bun.color(v,"number")}`);
}
