import React from "react";

export default function LkpQualityIndex({ index, tokens = {} }) {
  if (!index) return null;

  const { A, B, FG, M, W } = tokens;
  return (
    <section aria-label="LKP Index" style={{ maxWidth: 880, margin: "24px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 20px", border: `1px solid ${B}`, borderRadius: 16, background: W, color: FG }}>
        {index.iconUrl && (
          <img src={index.iconUrl} alt="" loading="lazy" width={48} height={48} style={{ objectFit: "contain", flexShrink: 0 }} />
        )}
        <div>
          <div style={{ color: A, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: 11, fontWeight: 700 }}>LKP Index</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 3 }}>{Number(index.score).toFixed(1)} · {index.displayName}</div>
          {index.description && <p style={{ margin: "5px 0 0", color: M }}>{index.description}</p>}
        </div>
      </div>
    </section>
  );
}
