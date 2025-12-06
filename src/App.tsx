import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import StartPage from "./pages/StartPage";
import GamePage from "./pages/GamePage";
import SettingsPage from "./pages/SettingsPage";
import ResultsPage from "./pages/ResultsPage";
import Header from "./components/Header/Header";
import { useAppDispatch } from "./store/hooks";
import { setResults } from "./store/resultsSlice";

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const saved = localStorage.getItem("results");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch(setResults(parsed));
      } catch {}
    }
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 b">
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/start" replace />} />
        <Route path="/start" element={<StartPage />} />
        <Route path="/game/:userId" element={<GamePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/results/:userId" element={<ResultsPage />} />
        <Route path="*" element={<Navigate to="/start" replace />} />
      </Routes>
    </div>
  );
}
