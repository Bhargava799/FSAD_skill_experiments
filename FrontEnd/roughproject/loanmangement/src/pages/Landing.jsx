import React from "react";
import { useNavigate } from "react-router-dom";

// You can later replace these with real images
const loan1 = "https://images.unsplash.com/photo-1554224155-6726b3ff858f";
const loan2 = "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1";
const loan3 = "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5";

export default function Landing() {
  const navigate = useNavigate();

  const loanCategories = [
    { id: 1, img: loan1, title: "Personal Loans" },
    { id: 2, img: loan2, title: "Business Financing" },
    { id: 3, img: loan3, title: "Education Loans" },
  ];

  const capabilities = [
    "Smart Loan Tracking",
    "Real-time Payment Monitoring",
    "Automated Interest Calculation",
    "Risk Analysis & Reports",
    "Multi-role Access System",
    "Secure Financial Architecture",
  ];

  const scrollContainerStyle = {
    display: "flex",
    gap: "1rem",
    overflowX: "auto",
    paddingBottom: "1rem",
  };

  const cardStyle = {
    minWidth: "320px",
    height: "420px",
    borderRadius: "1rem",
    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    cursor: "pointer",
    transition: "transform 0.35s ease",
    objectFit: "cover",
    flexShrink: 0,
  };

  const buttonStyle = {
    padding: "1rem 1.6rem",
    fontSize: "1rem",
    fontWeight: 700,
    borderRadius: "9999px",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.25s ease",
    border: "none",
    color: "#fff",
  };

  const primaryButton = {
    ...buttonStyle,
    background: "#1d4ed8",
  };

  const secondaryButton = {
    ...buttonStyle,
    background: "#059669",
  };

  return (
    <div style={{ width: "100%", fontFamily: "'Helvetica Neue', sans-serif", color: "#f1f7fb" }}>
      
      {/* HERO SECTION */}
      <section
        style={{
          height: "100vh",
          width: "100%",
          background: "linear-gradient(135deg, #0f172a, #1e293b)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            padding: "2.5rem",
            borderRadius: "16px",
            textAlign: "center",
            maxWidth: "900px",
          }}
        >
          <h1 style={{ fontSize: "4rem", fontWeight: 800, margin: 0 }}>
            Loan Management System
          </h1>

          <p style={{ fontSize: "1.15rem", marginTop: "1.2rem" }}>
            A unified financial platform to manage borrowers, lenders, loan approvals,
            repayment tracking, and advanced analytics — built for modern finance.
          </p>

          <div style={{ marginTop: 28, display: "flex", gap: 16, justifyContent: "center" }}>
            <button
              style={primaryButton}
              onClick={() => navigate("/borrower")}
              onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              Explore Platform
            </button>

            <button
              style={secondaryButton}
              onClick={() => navigate("/lender")}
              onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              View Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* ACTIVE LOAN CATEGORIES */}
      <section style={{ width: "100%", padding: "4rem 2rem", background: "#111827" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 20, textAlign: "center" }}>
          Active Loan Categories
        </h2>

        <div style={scrollContainerStyle}>
          {loanCategories.map((loan) => (
            <div key={loan.id} style={{ textAlign: "center" }}>
              <img
                src={loan.img}
                alt={loan.title}
                style={cardStyle}
                onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
              <h3 style={{ marginTop: 10 }}>{loan.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section style={{ width: "100%", padding: "4rem 2rem", background: "#0f172a" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 30, textAlign: "center" }}>
          Platform Capabilities
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {capabilities.map((feature, index) => (
            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "1.5rem",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              }}
            >
              {feature}
            </div>
          ))}
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "2rem", background: "#020617" }}>
        © 2026 Loan Management System — Built by Perry
      </footer>
    </div>
  );
}