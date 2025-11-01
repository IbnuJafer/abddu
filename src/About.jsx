import React from "react";

export default function About() {
  return (
    <div
      style={{
        fontFamily: "system-ui, Arial",
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "60px 20px",
      }}
    >
      {/* 🇪🇹 Ethiopian Flag Header */}
      <div
        style={{
          width: "100%",
          height: "18px",
          display: "flex",
          marginBottom: "40px",
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#0f9d58" }}></div>
        <div style={{ flex: 1, backgroundColor: "#f4c20d" }}></div>
        <div style={{ flex: 1, backgroundColor: "#db4437" }}></div>
      </div>

      {/* 🌍 Page Title */}
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "700",
          color: "#1e3a8a",
          marginBottom: "15px",
        }}
      >
        🇪🇹 About Ethiopia
      </h1>
      <p
        style={{
          fontSize: "1.1rem",
          maxWidth: "700px",
          textAlign: "center",
          color: "#475569",
          lineHeight: "1.8",
          marginBottom: "50px",
        }}
      >
        Ethiopia, one of the oldest nations in the world, is known for its
        rich culture, ancient history, and breathtaking landscapes. It is the
        land of origin, the only African nation never colonized, and the home
        of diverse traditions and unity in diversity.
      </p>

      {/* 🌄 About Cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          maxWidth: "1000px",
        }}
      >
        {/* 🏛️ Card 1 */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            width: "280px",
            padding: "25px",
            textAlign: "center",
            borderTop: "8px solid #0f9d58",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
          }}
        >
          <h3 style={{ color: "#1e3a8a", fontSize: "1.3rem", marginBottom: "10px" }}>
            🌋 Natural Beauty
          </h3>
          <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: "1.6" }}>
            From the Simien Mountains to the Danakil Depression, Ethiopia offers
            stunning landscapes and unique biodiversity found nowhere else.
          </p>
        </div>

        {/* 📜 Card 2 */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            width: "280px",
            padding: "25px",
            textAlign: "center",
            borderTop: "8px solid #f4c20d",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
          }}
        >
          <h3 style={{ color: "#1e3a8a", fontSize: "1.3rem", marginBottom: "10px" }}>
            📖 Ancient Civilization
          </h3>
          <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: "1.6" }}>
            Ethiopia is home to ancient kingdoms, such as Aksum, and historic
            sites like Lalibela and Axum, showcasing millennia of heritage.
          </p>
        </div>

        {/* ☕ Card 3 */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            width: "280px",
            padding: "25px",
            textAlign: "center",
            borderTop: "8px solid #db4437",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
          }}
        >
          <h3 style={{ color: "#1e3a8a", fontSize: "1.3rem", marginBottom: "10px" }}>
            ☕ Culture & Coffee
          </h3>
          <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: "1.6" }}>
            Ethiopia is the birthplace of coffee. Its rich culture, music, and
            hospitality reflect the warmth of its people.
          </p>
        </div>
      </div>

      {/* 💚💛❤️ Flag Footer */}
      <div
        style={{
          marginTop: "60px",
          width: "100%",
          height: "20px",
          display: "flex",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#0f9d58" }}></div>
        <div style={{ flex: 1, backgroundColor: "#f4c20d" }}></div>
        <div style={{ flex: 1, backgroundColor: "#db4437" }}></div>
      </div>

      {/* 📜 Footer Text */}
      <footer
        style={{
          textAlign: "center",
          color: "#475569",
          fontSize: "0.9rem",
          marginTop: "15px",
        }}
      >
        Proudly representing Ethiopia 🇪🇹 — Land of Origins
      </footer>
    </div>
  );
}
