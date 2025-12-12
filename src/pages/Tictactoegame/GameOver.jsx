import React from "react";

const GameOver = ({ winner, onRestart }) => {
  return (
    <div id="game-over">
      <h2>Game Over</h2>
      {winner && <p>{winner} Won !</p>}
      {!winner && <p>It's a Draw!</p>}
      <button id="restart-game-button" onClick={onRestart}>
        Restart Game
      </button>
    </div>
  );
};

export default GameOver;
