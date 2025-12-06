import type { BoardMatrix } from "../../utils/types";
import Cell from "./Cell";

interface BoardProps {
  board: BoardMatrix;
  onDrop: (col: number) => void;
}

export default function Board({ board, onDrop }: BoardProps) {
  const cols = board[0]?.length || 7;

  return (
    <div className="inline-block bg-blue-800 p-4 rounded-lg">
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, 48px)`
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              onClick={() => onDrop(c)}
              className="cursor-pointer"
            >
              <Cell value={cell} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}