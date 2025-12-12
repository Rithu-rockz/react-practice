import React, { Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Player from "./Player.jsx";
import Header from "./Header.jsx";
import GameBoard from "./GameBoard.jsx";
import GameOver from "./GameOver.jsx";
import Log from "./Log.jsx";
import { WINNING_COMBINATIONS } from "./winning-combinations.jsx";
import "../../App.css";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
}

const TicTacToeGame = () => {
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActivePlayer(gameTurns);
  let gameBoard = [...initialGameBoard.map((array) => [...array])];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];
    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = firstSquareSymbol;
    }
    console.log("Winner is", winner);
  }
  const hasDraw = gameTurns.length === 9 && !winner;
  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        {
          square: { row: rowIndex, col: colIndex },
          player: currentPlayer,
        },
        ...prevTurns,
      ];
      return updatedTurns;
    });
  }
  function handleRestart() {
    setGameTurns([]);
  }

  return (
    <>
      <div
        style={{
          width: "500px",
          margin: "0px auto",
        }}
      >
        <Header />
        <div className="tic-tac-game-container">
          <ol id="players" className="highlight-players">
            <Player
              name={"PLAYER 1"}
              symbol={"X"}
              isActive={activePlayer === "X"}
            />
            <Player
              name={"PLAYER 2"}
              symbol={"O"}
              isActive={activePlayer === "O"}
            />
          </ol>

          <div id="tic-tac-toe-game-board">
            {(winner || hasDraw) && (
              <GameOver winner={winner} onRestart={handleRestart} />
            )}
            <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
          </div>
        </div>
        <Log turns={gameTurns} />
      </div>
    </>
  );
};

export default TicTacToeGame;
