import React, { useState } from "react";

const TikTakToe = ({ arraySize }) => {
  // Step 1: Function to create empty board
  const createEmptyBoard = (n) => Array.from({ length: n }, () => Array(n).fill(null));

  // Step 2: State for board, turn, winner
  const [board, setBoard] = useState(createEmptyBoard(arraySize));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);

  // Step 3: Check winner function
  const checkWinner = (gameBoard) => {
    const n = gameBoard.length;

    // Check rows
    for (let i = 0; i < n; i++) {
      if (gameBoard[i][0] && gameBoard[i].every((cell) => cell === gameBoard[i][0])) {
        return gameBoard[i][0];
      }
    }

    // Check columns
    for (let j = 0; j < n; j++) {
      let col = [];
      for (let i = 0; i < n; i++) {
        col.push(gameBoard[i][j]);
      }
      if (col[0] && col.every((cell) => cell === col[0])) {
        return col[0];
      }
    }

    // Check main diagonal
    let diag1 = [];
    for (let i = 0; i < n; i++) {
      diag1.push(gameBoard[i][i]);
    }
    if (diag1[0] && diag1.every((cell) => cell === diag1[0])) return diag1[0];

    // Check anti-diagonal
    let diag2 = [];
    for (let i = 0; i < n; i++) {
      diag2.push(gameBoard[i][n - 1 - i]);
    }
    if (diag2[0] && diag2.every((cell) => cell === diag2[0])) return diag2[0];

    return null;
  };

  // Step 4: Handle cell click
  const handleClick = (row, col) => {
    if (board[row][col] || winner) return; // ignore filled cells or if game is over

    const newBoard = board.map((r) => [...r]);
    newBoard[row][col] = turn;
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }
  };

  // Step 5: Reset game
  const resetGame = () => {
    setBoard(createEmptyBoard(arraySize));
    setTurn("X");
    setWinner(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>{arraySize} × {arraySize} Tic Tac Toe</h2>
      <div style={{ marginBottom: "10px" }}>
        {winner ? <h3>Winner: {winner}</h3> : <h4>Turn: {turn}</h4>}
        <button onClick={resetGame}>Reset</button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${arraySize}, 50px)`,
          gap: "5px",
          justifyContent: "center",
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => handleClick(r, c)}
              style={{ width: "50px", height: "50px", fontSize: "20px" }}
            >
              {cell}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default TikTakToe;
