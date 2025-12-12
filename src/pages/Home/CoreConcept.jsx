import React from "react";
import { CORE_CONCEPTS } from "./data";

const CoreConcept = ({ title, img, description }) => {
  return (
    <li className="concept-classification">
      <img src={img} alt="concepts-logo" />
      <h3>{title}</h3>
      <h4>{description}</h4>
    </li>
  );
};

export default CoreConcept;
