import { useForm } from "react-hook-form";
import type { GameSettings } from "../utils/types";

export default function SettingsPage() {
  const saved = localStorage.getItem("connect4-settings");
  const defaultSettings: GameSettings = saved
    ? JSON.parse(saved)
    : { rows: 6, cols: 7 };

  const { register, handleSubmit } = useForm<GameSettings>({
    defaultValues: defaultSettings
  });

  const onSubmit = (data: GameSettings) => {
    const normalized = {
      rows: Math.max(4, Math.min(12, Number(data.rows) || 6)),
      cols: Math.max(5, Math.min(12, Number(data.cols) || 7))
    };
    localStorage.setItem("connect4-settings", JSON.stringify(normalized));
    alert("Налаштування збережено!");
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Налаштування гри</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full max-w-sm">
        <label className="flex flex-col text-white">
          Кількість рядків:
          <input
            type="number"
            {...register("rows")}
            min={4}
            max={12}
            className="p-2 text-black rounded mt-1"
          />
        </label>

        <label className="flex flex-col text-white">
          Кількість колонок:
          <input
            type="number"
            {...register("cols")}
            min={5}
            max={12}
            className="p-2 text-black rounded mt-1"
          />
        </label>

        <button
          type="submit"
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 text-white"
        >
          Зберегти
        </button>
      </form>
    </div>
  );
}
