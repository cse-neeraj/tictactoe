import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function TicTacToe() {
  const emptyBoard = Array(9).fill(null);
  const [board, setBoard] = useState(emptyBoard);
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  function calculateWinner(bd) {
    for (let [a, b, c] of winningLines) {
      if (bd[a] && bd[a] === bd[b] && bd[a] === bd[c]) {
        return bd[a];
      }
    }
    return null;
  }

  function handleClick(i) {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const win = calculateWinner(newBoard);
    if (win) setWinner(win);
    else if (newBoard.every((cell) => cell)) setIsDraw(true);
  }

  function resetGame() {
    setBoard(emptyBoard);
    setXIsNext(true);
    setWinner(null);
    setIsDraw(false);
  }

  useEffect(() => {
    if (winner || isDraw) {
      const timer = setTimeout(resetGame, 3000);
      return () => clearTimeout(timer);
    }
  }, [winner, isDraw]);

  const status = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "Draw!"
    : `Turn: ${xIsNext ? "X" : "O"}`;

  return (
    <div style={styles.container}>
      <motion.h1
        style={styles.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Tic Tac Toe
      </motion.h1>

      <div style={styles.board}>
        {board.map((cell, i) => (
          <motion.button
            key={i}
            onClick={() => handleClick(i)}
            whileTap={{ scale: 0.9 }}
            style={styles.cell}
          >
            {cell}
          </motion.button>
        ))}
      </div>

      <motion.div
        style={styles.status}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {status}
      </motion.div>

      <motion.button
        onClick={resetGame}
        whileHover={{ scale: 1.05 }}
        style={styles.resetButton}
      >
        Reset
      </motion.button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "sans-serif",
    background: "#f5f5f5",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 80px)",
    gap: "8px",
  },
  cell: {
    width: "80px",
    height: "80px",
    fontSize: "2rem",
    fontWeight: "bold",
    border: "2px solid #555",
    background: "#fff",
    cursor: "pointer",
  },
  status: {
    marginTop: "1rem",
    fontSize: "1.2rem",
    fontWeight: "500",
  },
  resetButton: {
    marginTop: "1rem",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#444",
    color: "white",
    cursor: "pointer",
  },
};
