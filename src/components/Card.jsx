import React from "react";

const Card = () => {
  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "60px auto",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "40px",
        flexWrap: "wrap", // 🔥 allows stacking on small screens
      }}
    >
      {/* Left Side */}
      <div
        style={{
          flex: "1 1 400px",
          maxWidth: "600px",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)", // 🔥 responsive text
            fontWeight: "700",
            marginBottom: "20px",
            color: "#153351",
          }}
        >
          Elomaze
        </h2>

        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: "1.8",
            color: "#555",
          }}
        >
         Elomaze is a student housing and marketplace platform that helps students find accommodation, connect with trusted providers, and access real community insights about where they live making student life simpler, safer, and more informed, starting from your campus and growing across cities.
        </p>
      </div>

      {/* Right Side */}
      <div
        style={{
          flex: "1 1 400px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <img
          src="/card.png"
          alt="Elomaze Dashboard"
          style={{
            width: "100%",
            maxWidth: "650px",
            borderRadius: "24px",
            display: "block",
            boxShadow:
              "0 40px 80px rgba(0,0,0,0.25), 0 20px 40px rgba(0,0,0,0.15)",
          }}
        />
      </div>
    </div>
  );
};

export default Card;
