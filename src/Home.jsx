import React from "react";

export default function Home() {
  return (
    <div
      style={{
        fontFamily: "system-ui, Arial",
        background:
          "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "80px",
      }}
    >
      {/* 🌐 Hero Section */}
      <div
        style={{
          textAlign: "center",
          maxWidth: "700px",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "10px",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          Welcome to <span style={{ color: "#facc15" }}>My React App</span>
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.6",
            opacity: 0.95,
          }}
        >
          Build modern web applications with React and Vite.  
          Fast setup, hot reload, and a smooth development experience.  
          Let’s turn your ideas into reality!
        </p>

        <button
          onClick={() => window.location.href = "/contact"}
          style={{
            marginTop: "25px",
            backgroundColor: "#facc15",
            color: "#1e3a8a",
            padding: "12px 24px",
            fontSize: "1rem",
            borderRadius: "10px",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#fde047")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#facc15")}
        >
          Get Started 🚀
        </button>
      </div>

      {/* ⚙️ Features Section */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "60px",
          maxWidth: "900px",
        }}
      >
        {/* Feature Card 1 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "10px" }}>⚡ Fast</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
            Enjoy blazing-fast development with Vite and React hot reload.
          </p>
        </div>

        {/* Feature Card 2 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "10px" }}>💡 Simple</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
            Minimal setup and easy-to-understand structure for beginners.
          </p>
        </div>

        {/* Feature Card 3 */}
        <div
          style={{
            backgroundColor: "white",
            color: "#1e3a8a",
            padding: "25px",
            borderRadius: "12px",
            width: "250px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3 style={{ fontSize: "1.3rem", marginBottom: "10px" }}>🎨 Beautiful</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
            Clean, modern design that looks great on all screen sizes.
          </p>
        </div>
      </div>

      {/* 👣 Footer */}
      <footer
        style={{
          marginTop: "80px",
          padding: "20px",
          backgroundColor: "rgba(0,0,0,0.2)",
          width: "100%",
          textAlign: "center",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} My React App. All rights reserved.
      </footer>
    </div>
  );
}
