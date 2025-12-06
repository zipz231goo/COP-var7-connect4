import type { BoardMatrix, CellValue } from '../utils/types';

export function checkWin(board: BoardMatrix, connect = 4): { winner: CellValue | 0; winningCells: [number,number][] } {
  const rows = board.length;
  const cols = board[0].length;
  const dirs = [
    [0,1], [1,0], [1,1], [1,-1]
  ]; // right, down, diag down-right, diag down-left

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const player = board[r][c];
      if (player === 0) continue;
      for (const [dr, dc] of dirs) {
        const cells = [[r,c]];
        let k;
        for (k = 1; k < connect; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) break;
          if (board[nr][nc] !== player) break;
          cells.push([nr, nc]);
        }
        if (cells.length === connect) {
          return { winner: player as CellValue, winningCells: cells as [number,number][] };
        }
      }
    }
  }
  return { winner: 0, winningCells: [] };
}