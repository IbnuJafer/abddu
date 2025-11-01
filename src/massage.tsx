import React from "react";

export default function Massage() {
  return (
    <div
      style={{
        fontFamily: "system-ui, Arial",
        background: "linear-gradient(135deg, #e0f2fe 0%, #93c5fd 100%)",
        minHeight: "100vh",
        padding: "60px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* 🧘 Header Section */}
      <div style={{ textAlign: "center", maxWidth: "700px" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            color: "#1e3a8a",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          💆 Relaxation & Wellness Zone
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#334155",
            lineHeight: "1.7",
            marginBottom: "40px",
          }}
        >
          Take a deep breath and unwind. This section is all about comfort,
          peace, and wellness. Here, you’ll find soothing techniques and
          messages designed to relax your body and refresh your mind.
        </p>
      </div>

      {/* 🪷 Massage Cards Section */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          maxWidth: "1000px",
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            width: "280px",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "12px" }}>🌿 Swedish Massage</h3>
          <p style={{ fontSize: "0.95rem", color: "#475569" }}>
            A gentle full-body massage to help you release tension and improve
            circulation. Perfect for stress relief and relaxation.
          </p>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            width: "280px",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "12px" }}>🔥 Deep Tissue Massage</h3>
          <p style={{ fontSize: "0.95rem", color: "#475569" }}>
            Focuses on deeper layers of muscles. Great for athletes and people
            dealing with chronic pain or tightness.
          </p>
        </div>

        {/* Card 3 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            width: "280px",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "12px" }}>💧 Aromatherapy</h3>
          <p style={{ fontSize: "0.95rem", color: "#475569" }}>
            Uses essential oils and calming scents to improve mood and promote a
            sense of balance and serenity.
          </p>
        </div>
      </div>

      {/* 🧘 Footer Section */}
      <div
        style={{
          marginTop: "60px",
          backgroundColor: "#1e3a8a",
          color: "white",
          width: "100%",
          padding: "20px",
          textAlign: "center",
          fontSize: "0.95rem",
        }}
      >
        Relax, recharge, and repeat. 🌸
      </div>
    </div>
  );
}
