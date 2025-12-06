import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store/hooks";
import { setUser } from "../store/userSlice";

export default function StartPage() {
  const [name, setName] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const start = () => {
    const id = uuidv4();
    dispatch(setUser({ id, name: name || "Player" }));
    localStorage.setItem("currentUser", JSON.stringify({ id, name }));
    navigate(`/game/${id}`);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Connect Four</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ім'я (опціонально)" className="p-2 border rounded" />
      <div className="flex gap-4">
        <button onClick={start} className="bg-blue-600 text-white px-4 py-2 rounded">Почати гру</button>
        <button onClick={() => navigate("/settings")} className="px-4 py-2 border rounded text-white">Налаштування</button>
      </div>
    </div>
  );
}
