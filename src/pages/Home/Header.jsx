import React from "react";
import headerImage from "../../assets/react.svg";

const reactDescriptions = ["general", "basic", "core"];

function genRandomDescription(max) {
  return Math.floor(Math.random() * max);
}

const Header = () => {
  const descriptions =
    reactDescriptions[genRandomDescription(reactDescriptions.length)];
  return (
    <div className="content-header">
      <img src={headerImage} alt="React Logo" className="content-logo" />
      <h1>React Essentials</h1>
      <p>
        {descriptions} React concepts you will need for almost any app you are
        going to build!
      </p>
    </div>
  );
};

export default Header;
