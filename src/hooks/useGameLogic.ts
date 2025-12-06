import { useState, useEffect } from "react";
import type { BoardMatrix, CellValue, GameSettings } from "../utils/types";

function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem("connect4-settings");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        rows: Number(parsed.rows) || 6,
        cols: Number(parsed.cols) || 7
      };
    }
  } catch (e) {
    // ignore
  }
  return { rows: 6, cols: 7 };
}

export function useGameLogic() {
  const settings = loadSettings();
  const { rows, cols } = settings;

  // board initialised based on rows/cols
  const [board, setBoard] = useState<BoardMatrix>(
    () => Array.from({ length: rows }, () => Array(cols).fill(0))
  );

  const [currentPlayer, setCurrentPlayer] = useState<CellValue>(1);
  const [winner, setWinner] = useState<CellValue | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  // If settings change while component mounted, reset board.
  useEffect(() => {
    setBoard(Array.from({ length: rows }, () => Array(cols).fill(0)));
    setCurrentPlayer(1);
    setWinner(null);
    setIsDraw(false);
  }, [rows, cols]);

  const checkWinner = (brd: BoardMatrix, r: number, c: number, p: CellValue) => {
    const directions = [
      [0, 1],
      [1, 0],
      [1, 1],
      [-1, 1],
    ];

    for (let [dr, dc] of directions) {
      let count = 1;
      // check forward
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr < rows && nc >= 0 && nc < cols && brd[nr][nc] === p) {
        count++; nr += dr; nc += dc;
      }
      // check backward
      nr = r - dr;
      nc = c - dc;
      while (nr >= 0 && nr < rows && nc >= 0 && nc < cols && brd[nr][nc] === p) {
        count++; nr -= dr; nc -= dc;
      }
      if (count >= 4) return true;
    }
    return false;
  };

const handleDrop = (col: number) => {
  if (winner || isDraw) return;
  console.log("[handleDrop] col clicked:", col);
  const newBoard = board.map((row) => [...row]);
  for (let r = rows - 1; r >= 0; r--) {
    if (newBoard[r][col] === 0) {
      newBoard[r][col] = currentPlayer;
      console.log("[handleDrop] placed", currentPlayer, "at", r, col);
      const isWin = checkWinner(newBoard, r, col, currentPlayer);
      if (isWin) {
        console.log("[handleDrop] WIN detected for", currentPlayer, { r, col });
        setWinner(currentPlayer);
        saveGameResult(currentPlayer);
      } else if (newBoard.every((row) => row.every((c) => c !== 0))) {
        console.log("[handleDrop] DRAW detected");
        setIsDraw(true);
        saveGameResult(null);
      }
      setBoard(newBoard);
      setCurrentPlayer((p) => (p === 1 ? 2 : 1));
      return;
    }
  }
  console.log("[handleDrop] column full or no space");
};


  const resetGame = () => {
    setBoard(Array.from({ length: rows }, () => Array(cols).fill(0)));
    setCurrentPlayer(1);
    setWinner(null);
    setIsDraw(false);
  };

  const saveGameResult = (winner: number | null) => {
    const history = JSON.parse(localStorage.getItem("results") || "[]");

    const newRecord = {
      date: new Date().toLocaleString(),
      result: winner === null
        ? "Нічия"
        : winner === 1
        ? "Переміг Червоний"
        : "Переміг Жовтий",
    };

    history.push(newRecord);
    localStorage.setItem("results", JSON.stringify(history));
  };

  return {
    board,
    currentPlayer,
    winner,
    isDraw,
    handleDrop,
    resetGame,
    settings
  };
}
