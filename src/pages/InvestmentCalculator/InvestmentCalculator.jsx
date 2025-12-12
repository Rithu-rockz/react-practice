import React, { useState } from "react";
import Header from "./Header.jsx";
import UserInput from "./UserInput.jsx";
import Results from "./Results.jsx";
import "../../App.css";

const InvestmentCalculator = () => {
  const [userInput, SetUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 7,
    duration: 10,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue) {
    SetUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue,
      };
    });
  }
  return (
    <div className="calc-container" style={{ textAlign: "center" }}>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} style={{}} />
      {!inputIsValid && <p>Please enter valid input data</p>}
      {inputIsValid && <Results input={userInput} />}
    </div>
  );
};

export default InvestmentCalculator;
