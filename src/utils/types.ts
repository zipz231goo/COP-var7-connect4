export type CellValue = 0 | 1 | 2;
export type BoardMatrix = CellValue[][];
export interface GameSettings {
  rows: number;
  cols: number;
}
