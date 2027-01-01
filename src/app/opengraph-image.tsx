import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "salihefe.info — Uygulama Marketi & Dijital Ürünler";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #312e81 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, color: "#e0e7ff" }}>
            salihefe.info
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Uygulama Marketi
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#c7d2fe",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Salih Efe tarafından geliştirilen web uygulamaları, eğitim araçları ve
            dijital ürünler.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            color: "#a5b4fc",
          }}
        >
          <span>🌟 Kelime Kutusu • 🌙 Nurlu Kelimeler • 📚 ÖdevBot</span>
          <span>salihefe.info/iletisim</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
