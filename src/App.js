import { useState } from "react";

function Square({ x }) {
  return <button className="square">{x}</button>;
}
export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  return (
    <>
      <div className="board-row">
        <Square x={squares[0]} />
        <Square x={squares[1]} />
        <Square x={squares[2]} />
      </div>
      <div className="board-row">
        <Square x={squares[3]} />
        <Square x={squares[4]} />
        <Square x={squares[5]} />
      </div>
      <div className="board-row">
        <Square x={squares[6]} />
        <Square x={squares[7]} />
        <Square x={squares[8]} />
      </div>
    </>
  );
}
