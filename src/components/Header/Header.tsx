import { Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";

export default function Header() {
  const user = useAppSelector((s) => s.user);
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between p-4 bg-white shadow">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/start")} className="font-bold text-lg text-white">ConnectFour</button>
        <Link to="/settings" className="text-sm text-gray-600">Налаштування</Link>
      </div>

      <div className="flex items-center gap-3">
        {user.id ? (
          <>
            <Link to={`/game/${user.id}`} className="text-sm text-blue-600">Гра</Link>
            <Link to={`/results/${user.id}`} className="text-sm text-blue-600">Результати</Link>
          </>
        ) : (
          <Link to="/start" className="text-sm text-gray-600">Почати</Link>
        )}
      </div>
    </header>
  );
}
