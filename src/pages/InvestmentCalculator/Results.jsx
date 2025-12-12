import React from "react";
import {
  calculateInvestmentResults,
  formatter,
} from "../../util/investment.js";

const Results = ({ input }) => {
  console.log("Input in Results:", input);
  const resultsData = calculateInvestmentResults(input);
  const initialInvestment =
    resultsData[0].valueEndOfYear -
    resultsData[0].interest -
    resultsData[0].annualInvestment;

  return (
    <table
      id="result"
      style={{ margin: "20px auto", border: "1px solid black", width: "550px" }}
    >
      <thead>
        <tr
          style={{
            backgroundColor: "rgb(195 157 157)",
            border: "1px solid black",
          }}
        >
          <th>Year </th>
          <th>Investment Value </th>
          <th>Interest(Year) </th>
          <th>Total Interest </th>
          <th>Invested Capital </th>
        </tr>
      </thead>
      <tbody>
        {resultsData.map((yearData) => {
          const totalInterest =
            yearData.valueEndOfYear -
            yearData.annualInvestment * yearData.year -
            initialInvestment;
          const totalAmountInvested = yearData.valueEndOfYear - totalInterest;
          return (
            <tr key={yearData.year}>
              <td style={{ padding: "5px", border: "1px solid black" }}>
                {yearData.year}
              </td>
              <td style={{ padding: "5px", border: "1px solid black" }}>
                {formatter.format(yearData.valueEndOfYear)}
              </td>
              <td style={{ padding: "5px", border: "1px solid black" }}>
                {formatter.format(yearData.interest)}
              </td>
              <td style={{ padding: "5px", border: "1px solid black" }}>
                {formatter.format(totalInterest)}
              </td>
              <td style={{ padding: "5px", border: "1px solid black" }}>
                {formatter.format(totalAmountInvested)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
export default Results;
