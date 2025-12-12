import React from "react";

const UserInput = ({ onChange, userInput }) => {
  return (
    <div id="user-input" style={{ width: "550px", margin: "0 auto" }}>
      <div
        className="input-form"
        style={{
          border: "3px solid black",
          padding: "18px",
          display: "grid", // changed: use grid to create 2 columns
          gridTemplateColumns: "0.5fr 0.5fr",
          gap: "28px 30px",
          alignItems: "start",
          boxSizing: "border-box",
          borderRadius: "8px",
          background: "rgb(240, 240, 240)",
        }}
      >
        <p>
          <label>Initial Investment</label>
          <input
            type="number"
            required
            value={userInput.initialInvestment}
            onChange={(e) => onChange("initialInvestment", e.target.value)}
          />
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="number"
            required
            value={userInput.annualInvestment}
            onChange={(e) => onChange("annualInvestment", e.target.value)}
          />
        </p>
        <p>
          <label>Expected Return</label>
          <input
            type="number"
            required
            value={userInput.expectedReturn}
            onChange={(e) => onChange("expectedReturn", e.target.value)}
          />
        </p>
        <p>
          <label>Duration (Years)</label>
          <input
            type="number"
            required
            value={userInput.duration}
            onChange={(e) => onChange("duration", e.target.value)}
          />
        </p>
      </div>
    </div>
  );
};

export default UserInput;
