import { useNavigate, useParams } from "react-router-dom";
import Board from "../components/Board/Board";
import { useGameLogic } from "../hooks/useGameLogic";

export default function GamePage() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { board, currentPlayer, winner, isDraw, handleDrop, resetGame, settings } = useGameLogic();

  return (
    <div className="p-6 flex flex-col items-center gap-6">
      <div className="text-sm text-gray-500">Розмір дошки: {settings.rows}×{settings.cols}</div>

      {!winner && !isDraw && (
        <h2 className="text-2xl font-semibold">
          Хід: {currentPlayer === 1 ? <span className="text-red-600">Червоний</span> : <span className="text-yellow-500">Жовтий</span>}
        </h2>
      )}

      {winner && (
        <h2 className="text-3xl font-bold text-green-600">
          Переміг: {winner === 1 ? <span className="text-red-600">Червоний</span> : <span className="text-yellow-500">Жовтий</span>}
        </h2>
      )}

      {isDraw && <h2 className="text-3xl font-bold text-orange-500">Нічия</h2>}

      <Board board={board} onDrop={handleDrop} />

      {(winner || isDraw) && (
        <div className="mt-4 flex gap-3">
          <button onClick={resetGame} className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-900">
            Нова гра
          </button>
          <button onClick={() => navigate(`/results/${userId || ""}`)} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
            Результати
          </button>
          <button onClick={() => navigate("/start")} className="px-4 py-2 rounded bg-gray-500 text-white hover:bg-gray-600">
            На головну
          </button>
        </div>
      )}
    </div>
  );
}
