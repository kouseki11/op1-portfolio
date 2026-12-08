import { ImageResponse } from "next/og";

export const alt =
  "Muhamad Fadhil Daksana — Full-Stack, Go Backend & AI Native Engineer";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F5F0",
          padding: "56px",
          border: "12px solid #18181B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              border: "4px solid #18181B",
              backgroundColor: "#FFFFFF",
              padding: "10px 18px",
              fontSize: "20px",
              fontWeight: 800,
              color: "#18181B",
            }}
          >
            <div
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "999px",
                backgroundColor: "#10B981",
                border: "3px solid #18181B",
              }}
            />
            <span>AVAILABLE FOR WORK • BOGOR, ID</span>
          </div>

          <div
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#18181B",
              border: "4px solid #18181B",
              backgroundColor: "#F59E0B",
              padding: "10px 18px",
            }}
          >
            daksana.online
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              lineHeight: 1.08,
              color: "#18181B",
            }}
          >
            MUHAMAD FADHIL DAKSANA
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#3F3F46",
            }}
          >
            Full-Stack Developer • Go Distributed Backends • AI Native Engineer
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          <div
            style={{
              border: "4px solid #18181B",
              backgroundColor: "#2563EB",
              color: "#FFFFFF",
              padding: "12px 20px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            25+ PAYMENT GATEWAYS
          </div>
          <div
            style={{
              border: "4px solid #18181B",
              backgroundColor: "#FF4D2D",
              color: "#FFFFFF",
              padding: "12px 20px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            KIRINUKI & SHIORI AI
          </div>
          <div
            style={{
              border: "4px solid #18181B",
              backgroundColor: "#10B981",
              color: "#18181B",
              padding: "12px 20px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            16 RABBITMQ WORKERS
          </div>
        </div>
      </div>
    ),
    size
  );
}
