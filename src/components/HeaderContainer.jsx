import React from "react";
import { Link } from "react-router-dom";

const HeaderContainer = () => {
  return (
    <div
      id="header-container"
      style={{
        backgroundColor: "rgb(195 157 157)",
        padding: "10px 20px",
        marginBottom: "20px",
      }}
    >
      <ul
        id="nav-links"
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={{ textDecoration: "none", color: "black" }}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/tic-tac-toe-game"
            style={{ textDecoration: "none", color: "black" }}
          >
            TicTacToeGame
          </Link>
        </li>
        <li>
          <Link
            to="/investment-calculator"
            style={{ textDecoration: "none", color: "black" }}
          >
            InvestmentCalculator
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default HeaderContainer;
