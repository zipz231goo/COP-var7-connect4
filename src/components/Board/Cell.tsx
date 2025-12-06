import type { CellValue } from "../../utils/types";

export default function Cell({ value }: { value: CellValue }) {
  const color =
    value === 1 ? "bg-red-500" :
    value === 2 ? "bg-yellow-400" :
    "bg-gray-300";

  return (
    <div className={`w-12 h-12 rounded-full ${color} border-2 border-gray-600`} />
  );
}
