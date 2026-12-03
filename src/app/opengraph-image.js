import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Salaam Ridwat – Personal Website Design and Development";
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
          justifyContent: "center",
          padding: "85px",
          backgroundColor: "#F8F7F3",
          color: "#173F5F",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 25,
            fontWeight: 600,
          }}
        >
          Salaam Ridwat
          <span style={{ color: "#D6A84B" }}>.</span>
        </div>

        <div
          style={{
            width: 65,
            height: 4,
            marginTop: 55,
            backgroundColor: "#D6A84B",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 30,
            fontSize: 72,
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: "-3px",
          }}
        >
          <span>Your work deserves</span>
          <span>
            a <span style={{ color: "#B78C3B" }}>home</span> of its own.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 35,
            fontSize: 23,
            color: "#51606E",
          }}
        >
          Personal websites · Professional portfolios · Custom development
        </div>

        <div
          style={{
            position: "absolute",
            right: 75,
            bottom: 65,
            fontSize: 20,
            color: "#B78C3B",
          }}
        >
          salaamridwat.vercel.app
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}