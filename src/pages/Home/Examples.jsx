import React from "react";
import TabButton from "./TabButton";
import { EXAMPLES } from "./data";
import { useState } from "react";
import Section from "./Section";
import Tabs from "./Tabs";

const Examples = () => {
  const [selectedContent, setSelectedContent] = useState("");
  function handleSelect(selectedTab) {
    setSelectedContent(selectedTab);
  }

  let tabContent = <p>Please select a tab to know more</p>;
  if (selectedContent) {
    tabContent = (
      <div className="tab-content">
        <h1>{EXAMPLES[selectedContent].title}</h1>
        <p>{EXAMPLES[selectedContent].description}</p>
        <pre>
          <code>{EXAMPLES[selectedContent].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <Section title={"Examples"} className="tab-section">
      <div className="tab-button">
        <Tabs
          buttonsContainer="menu"
          buttons={
            <div
              style={{
                display: "flex",
                listStyleType: "none",
                flexDirection: "row",
                gap: "10px",
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "white",
                borderRadius: "4px",
                marginLeft: 0,
              }}
            >
              <TabButton
                isSelected={selectedContent === "components"}
                onClick={() => {
                  handleSelect("components");
                }}
              >
                Components
              </TabButton>
              <TabButton
                isSelected={selectedContent === "jsx"}
                onClick={() => {
                  handleSelect("jsx");
                }}
              >
                Jsx
              </TabButton>
              <TabButton
                isSelected={selectedContent === "props"}
                onClick={() => {
                  handleSelect("props");
                }}
              >
                Props
              </TabButton>
              <TabButton
                isSelected={selectedContent === "state"}
                onClick={() => {
                  handleSelect("state");
                }}
              >
                State
              </TabButton>
            </div>
          }
        >
          {tabContent}
        </Tabs>
      </div>
    </Section>
  );
};

export default Examples;
