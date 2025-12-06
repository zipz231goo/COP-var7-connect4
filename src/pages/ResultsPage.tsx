import { Link, useParams } from "react-router-dom";

export default function ResultsPage() {
  const { userId } = useParams();
  const results = JSON.parse(localStorage.getItem("results") || "[]");

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Історія ігор</h1>

      {results.length === 0 ? (
        <p>Ще немає збережених результатів</p>
      ) : (
        <ul className="space-y-2">
          {results.map((res: any, i: number) => (
            <li key={i} className="bg-white p-3 rounded shadow">
              {res.date} — {res.result}
            </li>
          ))}
        </ul>
      )}

      <Link
        to={`/start`}
        className="border-solid border-2 mt-6 inline-block text-white px-4 py-2 rounded"
      >
        Назад
      </Link>
    </div>
  );
}
