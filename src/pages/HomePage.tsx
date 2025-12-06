import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

export default function HomePage() {
  const navigate = useNavigate();

  function startGame() {
    const id = uuidv4();
    navigate(`/game/${id}`);
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Connect Four — Початок</h1>
      <p className="mb-6">Натисни кнопку, щоб почати гру.</p>
      <button onClick={startGame} className="px-6 py-2 bg-blue-600 text-white rounded">Почати гру</button>
    </div>
  );
}
