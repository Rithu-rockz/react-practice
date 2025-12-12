import React, { useState } from "react";

const Player = ({ name, symbol, isActive }) => {
  ////onPlayerNameChange }) => {
  const [updatedPlayerName, setUpdtedPlayerName] = useState(name);
  const [isEdited, setIsEdited] = useState(false);
  const handleEdit = () => {
    setIsEdited((Editing) => !Editing);
    //if (isEdited) {      onPlayerNameChange(symbol, updatedPlayerName);    }
  };
  const handleChange = (event) => {
    setUpdtedPlayerName(event.target.value);
  };
  let playerName = <span className="player-name">{updatedPlayerName}</span>;
  if (isEdited) {
    playerName = (
      <input
        type="text"
        required
        value={updatedPlayerName}
        onChange={handleChange}
      />
    );
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player-info">
        {playerName}
        <span className="symbol">{symbol}</span>
      </span>
      <button onClick={handleEdit} className="edit-player-info">
        {isEdited ? "Save" : "Edit"}
      </button>
    </li>
  );
};

export default Player;
