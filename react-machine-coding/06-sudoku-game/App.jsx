import React from 'react';
import { useState } from 'react'
const initialBoard = [[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],
[0, 0, 0, 0, 0, 0, 0, 0, 0],]
function App() {
  const [board, setBoard] = useState(initialBoard);
  const handleCellChangeHandler = (rowIndex, columnIndex, val) => {
    if (val !== "" && !/^[1-9]$/.test(val)) return;
    const num = val === "" ? 0 : Number(val);
    if (num !== 0 && !isValidMove(board, rowIndex, columnIndex, num)) {
      alert("Number already exists!");
      return;
    }
    setBoard((prev) => {
      const updatedBoard = prev.map((row) => [...row]);
      updatedBoard[rowIndex][columnIndex] = num;
      return updatedBoard;
    })
  }
  const isValidMove = (board, rowIndex, columnIndex, num) => {
    for (let i = 0; i < 9; i++) {
      if (i !== columnIndex && board[rowIndex][i] === num) return false;
      if (i !== rowIndex && board[i][columnIndex] === num) return false;
    }
    const rowLen = Math.floor(rowIndex / 3) * 3;
    const colLen = Math.floor(columnIndex / 3) * 3;
    for (let i = rowLen; i < rowLen + 3; i++) {
      for (let j = colLen; j < colLen + 3; j++) {
        if((i!==rowIndex || j!==columnIndex)&& board[i][j]===num)return false;
      }
    }
    return true;
  }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 40px)", gap: "2px" }}>
      {board.map((row, rowIndex) => row.map((column, columnIndex) => (
        <input key={`${rowIndex}-${columnIndex}`} type="text" maxLength="1"
          value={column === 0 ? "" : column} onChange={(e) => handleCellChangeHandler(rowIndex, columnIndex, e.target.value)} style={{
            width: "35px",
            height: "35px",
            textAlign: "center"
          }} />
      ))
      )}
    </div>
  )
}

export default App
