export function BrandMark({ size, inverted = false }: { size: number; inverted?: boolean; }) {
  const thickness = Math.round(size * 0.14);
  const length = Math.round(size * 0.55);
  const edge = Math.round((size - length) / 2);
  const middle = Math.round((size - thickness) / 2);
  const background = inverted ? "#ffffff" : "#0f766e";
  const bars = inverted ? "#0f766e" : "#ffffff";
  return (
    <div style={{ width: size, height: size, display: "flex", position: "relative", background, borderRadius: Math.round(size * 0.28) }}>
      <div style={{ position: "absolute", left: edge, top: middle, width: length, height: thickness, background: bars, borderRadius: thickness / 2 }} />
      <div style={{ position: "absolute", left: middle, top: edge, width: thickness, height: length, background: bars, borderRadius: thickness / 2 }} />
    </div>
  );
}