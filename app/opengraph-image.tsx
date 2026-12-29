import { ImageResponse } from "next/og";

export const alt =
  "Shiva Bhandari — IT Support Specialist in Melbourne, Australia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "62px 72px",
          background: "#08090C",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "-160px",
            width: "640px",
            height: "640px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(72,223,255,0.24), rgba(72,223,255,0) 66%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-160px",
            bottom: "-260px",
            width: "680px",
            height: "680px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(198,255,69,0.2), rgba(198,255,69,0) 66%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "13px",
                background: "#C6FF45",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#08090C",
                fontSize: "20px",
                fontWeight: 800,
                marginRight: "16px",
              }}
            >
              SB
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              SHIVA BHANDARI
            </div>
          </div>
          <div
            style={{
              fontSize: "15px",
              letterSpacing: "3px",
              color: "#969DAA",
            }}
          >
            MELBOURNE, AUSTRALIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "16px",
              letterSpacing: "3.5px",
              color: "#C6FF45",
              marginBottom: "22px",
            }}
          >
            IT SUPPORT SPECIALIST / MELBOURNE, AUSTRALIA
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "108px",
              fontWeight: 900,
              letterSpacing: "-5px",
              lineHeight: 0.88,
            }}
          >
            <span>TECHNOLOGY</span>
            <span>SHOULD JUST</span>
            <span style={{ color: "#C6FF45" }}>
              WORK<span style={{ color: "#48DFFF" }}>.</span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(245,247,250,0.14)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#969DAA",
          }}
        >
          <span>Microsoft 365 · Azure · Networking · Infrastructure</span>
          <span style={{ color: "#F5F7FA" }}>tn.sshivabhandari@gmail.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
