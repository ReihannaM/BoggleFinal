import React from "react";
import "./Board.css";

function Board({ board }) {
  function tile(id, letter) {
    return (
      <div key={id} className="Tile">
        {letter}
      </div>
    );
  }

  function rowOfTiles(id, row) {
    return (
      <div key={id} className="Tile-row">
        {row.map((letter, i) => tile(id + "-" + i, letter))}
      </div>
    );
  }

  return (
    <div className="Board-div">
      {board.map((row, index) => rowOfTiles(index, row))}
    </div>
  );
}

export default Board;
